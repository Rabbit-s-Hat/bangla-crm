import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { type RowLevelPermissionPredicateGroupDTO } from 'src/engine/metadata-modules/row-level-permission-predicate/dtos/row-level-permission-predicate-group.dto';
import { RowLevelPermissionPredicateGroupEntity } from 'src/engine/metadata-modules/row-level-permission-predicate/entities/row-level-permission-predicate-group.entity';
import { RowLevelPermissionPredicateEntity } from 'src/engine/metadata-modules/row-level-permission-predicate/entities/row-level-permission-predicate.entity';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';

// BanglaCRM has no row-level permission rules: reads are always empty. The
// cleanup method removes any legacy rows left in the database.
@Injectable()
export class RowLevelPermissionPredicateGroupService {
  constructor(
    @InjectRepository(RowLevelPermissionPredicateGroupEntity)
    private readonly rowLevelPermissionPredicateGroupRepository: Repository<RowLevelPermissionPredicateGroupEntity>,
    @InjectRepository(RowLevelPermissionPredicateEntity)
    private readonly rowLevelPermissionPredicateRepository: Repository<RowLevelPermissionPredicateEntity>,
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
    await this.rowLevelPermissionPredicateRepository.delete({ workspaceId });
    await this.rowLevelPermissionPredicateGroupRepository.delete({
      workspaceId,
    });

    await this.workspaceCacheService.invalidateAndRecompute(workspaceId, [
      'flatRowLevelPermissionPredicateMaps',
      'flatRowLevelPermissionPredicateGroupMaps',
    ]);
  }
}
