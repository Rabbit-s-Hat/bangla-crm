import { Injectable } from '@nestjs/common';

import { msg } from '@lingui/core/macro';
import { isNonEmptyArray } from '@sniptt/guards';

import { type WorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import {
  RecordShareException,
  RecordShareExceptionCode,
} from 'src/engine/core-modules/record-share/record-share.exception';
import { type ShareWithInput } from 'src/engine/core-modules/record-share/types/share-with-input.type';
import { type WorkspaceTransactionScope } from 'src/engine/twenty-orm/types/workspace-transaction-scope.type';

// The create APIs still accept a shareWith argument; BanglaCRM has no record
// sharing, so a non-empty list is refused and nothing is ever stored.
@Injectable()
export class ShareWithService {
  async validateShareWithOrThrow({
    shareWith,
  }: {
    authContext: WorkspaceAuthContext;
    shareWith?: ShareWithInput[] | null;
  }): Promise<void> {
    if (isNonEmptyArray(shareWith)) {
      throw new RecordShareException(
        'shareWith is not supported: record sharing is not available',
        RecordShareExceptionCode.INVALID_SHARE_WITH,
        { userFriendlyMessage: msg`Record sharing is not available.` },
      );
    }
  }

  async insertRecordSharesForCreatedRecords(_args: {
    authContext: WorkspaceAuthContext;
    objectMetadataId: string;
    recordIds: string[];
    apiKeyRoleMap: Record<string, string>;
    shareWith?: ShareWithInput[] | null;
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<void> {}
}
