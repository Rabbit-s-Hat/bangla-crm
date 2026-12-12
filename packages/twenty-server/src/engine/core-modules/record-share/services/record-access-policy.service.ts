import { Injectable } from '@nestjs/common';

import { isNonEmptyString } from '@sniptt/guards';
import { type ObjectRecordEvent } from 'twenty-shared/database-events';

import { type EventRecordAccessGate } from 'src/engine/core-modules/record-share/types/event-record-access-gate.type';
import {
  evaluateRowAccessPolicy,
  type RowAccessRecord,
} from 'src/engine/core-modules/record-share/utils/evaluate-row-access-policy.util';
import { buildRowAccessPolicy } from 'src/engine/twenty-orm/utils/build-row-access-policy.util';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';
import { type WorkspaceEventBatch } from 'src/engine/workspace-event-emitter/types/workspace-event-batch.type';

const readEventRecord = (
  event: ObjectRecordEvent,
): RowAccessRecord | undefined => {
  const properties = event.properties as {
    after?: Record<string, unknown>;
    before?: Record<string, unknown>;
  };
  const snapshot = properties.after ?? properties.before;

  if (!isNonEmptyString(event.recordId)) {
    return undefined;
  }

  return { ...(snapshot ?? {}), id: event.recordId };
};

// Decides which records of an event batch a subject (a member, a webhook, an
// application) may receive, using the same policy as its queries.
@Injectable()
export class RecordAccessPolicyService {
  constructor(private readonly workspaceCacheService: WorkspaceCacheService) {}

  buildEventRecordAccessGate({
    workspaceId,
    objectMetadata,
    events,
  }: WorkspaceEventBatch<ObjectRecordEvent>): EventRecordAccessGate {
    const records = events
      .map(readEventRecord)
      .filter((record): record is RowAccessRecord => record !== undefined);

    return {
      resolveAdmittedRecordIds: async (subject) => {
        const { flatObjectMetadataMaps, flatFieldMetadataMapsOrm } =
          await this.workspaceCacheService.getOrRecompute(workspaceId, [
            'flatObjectMetadataMaps',
            'flatFieldMetadataMapsOrm',
          ]);

        const policy = buildRowAccessPolicy({
          subject,
          environment: {
            flatObjectMetadataMaps,
            flatFieldMetadataMaps: flatFieldMetadataMapsOrm,
            isRecordSharingEnabled: false,
          },
          tableAlias: objectMetadata.nameSingular,
          flatObjectMetadata: objectMetadata,
          operationType: 'select',
          depth: 0,
        });

        return evaluateRowAccessPolicy({
          policy,
          records,
          context: {
            flatFieldMetadataMaps: flatFieldMetadataMapsOrm,
            shouldIgnoreSoftDeleteDefaultFilter: true,
            fetchRecordShares: async () => [],
            resolveRecordIdsReadableThroughParents: async () => new Set(),
          },
        });
      },
    };
  }
}
