import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RecordShareStorageModule } from 'src/engine/core-modules/record-share/record-share-storage.module';
import { RecordSharingResolver } from 'src/engine/core-modules/record-share/resolvers/record-sharing.resolver';
import { RecordAccessPolicyService } from 'src/engine/core-modules/record-share/services/record-access-policy.service';
import { RecordSharingService } from 'src/engine/core-modules/record-share/services/record-sharing.service';
import { ShareWithService } from 'src/engine/core-modules/record-share/services/share-with.service';
import { UserWorkspaceEntity } from 'src/engine/core-modules/user-workspace/user-workspace.entity';
import { TwentyOrmModule } from 'src/engine/twenty-orm/twenty-orm.module';
import { WorkspaceCacheModule } from 'src/engine/workspace-cache/workspace-cache.module';

@Module({
  imports: [
    TwentyOrmModule,
    WorkspaceCacheModule,
    RecordShareStorageModule,
    TypeOrmModule.forFeature([UserWorkspaceEntity]),
  ],
  providers: [
    ShareWithService,
    RecordAccessPolicyService,
    RecordSharingService,
    RecordSharingResolver,
  ],
  exports: [
    RecordShareStorageModule,
    RecordSharingService,
    ShareWithService,
    RecordAccessPolicyService,
  ],
})
export class RecordShareModule {}
