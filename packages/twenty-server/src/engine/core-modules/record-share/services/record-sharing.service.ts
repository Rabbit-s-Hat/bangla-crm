import { Injectable } from '@nestjs/common';

import { msg } from '@lingui/core/macro';
import {
  MetadataReadability,
  type RecordShareAccessLevel,
} from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { type UserWorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import { NotFoundError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';
import { type RecordPermissionsDTO } from 'src/engine/core-modules/record-share/dtos/record-permissions.dto';
import {
  type RecordSharePrincipalInput,
  type RecordSharingDTO,
  type RecordSharingTargetInput,
} from 'src/engine/core-modules/record-share/dtos/record-sharing.dto';
import {
  RecordShareException,
  RecordShareExceptionCode,
} from 'src/engine/core-modules/record-share/record-share.exception';
import { findFlatEntityByIdInFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/utils/find-flat-entity-by-id-in-flat-entity-maps.util';
import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';
import { type OperationType } from 'src/engine/twenty-orm/repository/permissions.utils';
import { WorkspaceOrmManager } from 'src/engine/twenty-orm/workspace-orm.manager';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';

type RecordSharingArgs = RecordSharingTargetInput & {
  authContext: UserWorkspaceAuthContext;
  withDeleted?: boolean;
};

// Record permissions (what the viewer may do with a record) are computed
// from roles and object readability. BanglaCRM has no per-record sharing:
// getSharing reports sharing as off and setShare is refused.
@Injectable()
export class RecordSharingService {
  constructor(
    private readonly workspaceOrmManager: WorkspaceOrmManager,
    private readonly workspaceCacheService: WorkspaceCacheService,
  ) {}

  async getPermissions(args: RecordSharingArgs): Promise<RecordPermissionsDTO> {
    const permissions = await this.getPermissionsForRecords({
      ...args,
      recordIds: [args.recordId],
    });
    return permissions.get(args.recordId)!;
  }

  async getPermissionsForRecords(
    args: Omit<RecordSharingArgs, 'recordId'> & { recordIds: string[] },
  ): Promise<Map<string, RecordPermissionsDTO>> {
    const { objectMetadata } = await this.getSharingObject(args);
    return this.workspaceOrmManager.executeInWorkspaceContext(async () => {
      const repository =
        this.workspaceOrmManager.getRepositoryWithContextPermissions(
          objectMetadata.nameSingular,
        );
      const readableIds = await repository.findRecordIdsAllowedForOperation({
        recordIds: args.recordIds,
        operationType: 'select',
        withDeleted: args.withDeleted ?? true,
      });
      const allowed = async (operationType: OperationType) =>
        new Set(
          await repository.findRecordIdsAllowedForOperation({
            recordIds: readableIds,
            operationType,
            withDeleted: args.withDeleted ?? true,
          }),
        );
      const [writableIds, deletableIds, softDeletableIds] = await Promise.all([
        allowed('update'),
        allowed('delete'),
        allowed('soft-delete'),
      ]);
      const readableIdSet = new Set(readableIds);
      return new Map(
        args.recordIds.map((id) => [
          id,
          {
            canRead: readableIdSet.has(id),
            canUpdate: writableIds.has(id),
            canDelete: deletableIds.has(id),
            canSoftDelete: softDeletableIds.has(id),
          },
        ]),
      );
    }, args.authContext);
  }

  async getSharing(args: RecordSharingArgs): Promise<RecordSharingDTO> {
    const { objectMetadata } = await this.getSharingObject(args);
    const permissions = await this.getPermissions(args);

    if (!permissions.canRead) {
      throw new NotFoundError('Record not found');
    }

    return {
      viewerAccessLevel: null,
      permissions,
      isEnabled: false,
      hasInheritedAccess: false,
      isOpenByDefault:
        objectMetadata.readability === MetadataReadability.OPEN ||
        objectMetadata.readability === MetadataReadability.INHERITED,
      generalAccessLevel: null,
      isGeneralAccessDefault: true,
      sharingReach: objectMetadata.sharingReach,
      roles: [],
      shares: [],
    };
  }

  async setShare(
    _args: RecordSharingArgs & {
      principal: RecordSharePrincipalInput;
      accessLevel: RecordShareAccessLevel;
      enabled: boolean;
    },
  ): Promise<RecordSharingDTO> {
    throw new RecordShareException(
      'Record sharing is not available',
      RecordShareExceptionCode.INVALID_SHARE_WITH,
      { userFriendlyMessage: msg`Record sharing is not available.` },
    );
  }

  private async getSharingObject(
    args: Omit<RecordSharingArgs, 'recordId'>,
  ): Promise<{ objectMetadata: FlatObjectMetadata }> {
    const { flatObjectMetadataMaps } =
      await this.workspaceCacheService.getOrRecompute(
        args.authContext.workspace.id,
        ['flatObjectMetadataMaps'],
      );
    const objectMetadata = findFlatEntityByIdInFlatEntityMaps({
      flatEntityId: args.objectMetadataId,
      flatEntityMaps: flatObjectMetadataMaps,
    });

    if (!isDefined(objectMetadata)) {
      throw new NotFoundError('Record not found');
    }

    return { objectMetadata };
  }
}
