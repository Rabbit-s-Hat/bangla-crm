import { Injectable } from '@nestjs/common';

import { type EntityManager, type FindOptionsWhere } from 'typeorm';

import { type RecordShareInput } from 'src/engine/core-modules/record-share/types/record-share-input.type';
import { type RecordShare } from 'src/engine/core-modules/record-share/types/record-share.type';
import { type WorkspaceTransactionScope } from 'src/engine/twenty-orm/types/workspace-transaction-scope.type';

// BanglaCRM stores no per-record shares. The service keeps its interface so
// callers (workflow runs, AI chat, member removal) need no special cases:
// writes do nothing and reads find nothing.
@Injectable()
export class RecordShareStorageService {
  async setManualShare(_args: {
    workspaceId: string;
    share: Omit<RecordShareInput, 'rowCause'>;
    enabled: boolean;
    transactionScope: WorkspaceTransactionScope;
  }): Promise<void> {}

  async insertMany(_args: {
    workspaceId: string;
    recordShares: RecordShareInput[];
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<void> {}

  async deleteByRecordIds(_args: {
    workspaceId: string;
    objectMetadataId: string;
    recordIds: string[];
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<void> {}

  async deleteByRecordIdsInTransaction(_args: {
    workspaceId: string;
    objectMetadataId: string;
    recordIds: string[];
    manager: EntityManager;
  }): Promise<void> {}

  async deleteMatching(_args: {
    workspaceId: string;
    criteria: FindOptionsWhere<RecordShare>[];
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<void> {}

  async deleteBySourceId(_args: {
    workspaceId: string;
    sourceId: string;
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<void> {}

  async transferMemberGrants(_args: {
    workspaceId: string;
    objectMetadataIds: string[];
    fromWorkspaceMemberId: string;
    toWorkspaceMemberId: string | undefined;
  }): Promise<void> {}

  async findByRecordIds(_args: {
    workspaceId: string;
    objectMetadataId: string;
    recordIds: string[];
    transactionScope?: WorkspaceTransactionScope;
  }): Promise<RecordShare[]> {
    return [];
  }
}
