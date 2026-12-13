import { Injectable } from '@nestjs/common';

import { type UserWorkspaceEntity } from 'src/engine/core-modules/user-workspace/user-workspace.entity';

// No per-record shares exist in BanglaCRM, so a departing member leaves
// nothing to hand over. PRIVATE records they created stay visible to roles
// with access to all records.
@Injectable()
export class RecordShareOwnershipTransferService {
  async transferRecordSharesToCustodian(_args: {
    removedUserWorkspace: UserWorkspaceEntity;
    removedWorkspaceMemberId: string;
    actingUserWorkspaceId?: string;
  }): Promise<void> {}
}
