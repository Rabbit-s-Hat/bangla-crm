import { Injectable } from '@nestjs/common';

import { type RowLevelPermissionPredicateGroupDTO } from 'src/engine/metadata-modules/row-level-permission-predicate/dtos/row-level-permission-predicate-group.dto';
import { RowLevelPermissionPredicateGroupEntity } from 'src/engine/metadata-modules/row-level-permission-predicate/entities/row-level-permission-predicate-group.entity';
import { RowLevelPermissionPredicateEntity } from 'src/engine/metadata-modules/row-level-permission-predicate/entities/row-level-permission-predicate.entity';
import { InjectWorkspaceScopedRepository } from 'src/engine/twenty-orm/workspace-scoped-repository/inject-workspace-scoped-repository.decorator';
import { type WorkspaceScopedRepository } from 'src/engine/twenty-orm/workspace-scoped-repository/workspace-scoped-repository';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';

// BanglaCRM has no row-level permission rules: reads are always empty. The
// cleanup method removes any legacy rows left in the database.
@Injectable()
export class RowLevelPermissionPredicateGroupService {
  constructor(
    @InjectWorkspaceScopedRepository(RowLevelPermissionPredicateGroupEntity)
    private readonly rowLevelPermissionPredicateGroupRepository: WorkspaceScopedRepository<RowLevelPermissionPredicateGroupEntity>,
    @InjectWorkspaceScopedRepository(RowLevelPermissionPredicateEntity)
    private readonly rowLevelPermissionPredicateRepository: WorkspaceScopedRepository<RowLevelPermissionPredicateEntity>,
    private readonly workspaceCacheService: WorkspaceCacheService,
  ) {}

  async findByWorkspaceId(
    _workspaceId: string,
  ): Promise<RowLevelPermissionPredicateGroupDTO[]> {
    return [];
  }

  async findByRole(
    _workspaceId: string,
    _roleId: string,
  ): Promise<RowLevelPermissionPredicateGroupDTO[]> {
    return [];
  }

  async findById(
    _id: string,
    _workspaceId: string,
  ): Promise<RowLevelPermissionPredicateGroupDTO | null> {
    return null;
  }

  async deleteAllRowLevelPermissionPredicateGroups(
    workspaceId: string,
  ): Promise<void> {
    await this.rowLevelPermissionPredicateRepository.delete(workspaceId, {});
    await this.rowLevelPermissionPredicateGroupRepository.delete(
      workspaceId,
      {},
    );

    await this.workspaceCacheService.invalidateAndRecompute(workspaceId, [
      'flatRowLevelPermissionPredicateMaps',
      'flatRowLevelPermissionPredicateGroupMaps',
    ]);
  }
}
