import { Injectable } from '@nestjs/common';

import { type UpsertRowLevelPermissionPredicatesInput } from 'src/engine/metadata-modules/row-level-permission-predicate/dtos/inputs/upsert-row-level-permission-predicates.input';
import { type RowLevelPermissionPredicateDTO } from 'src/engine/metadata-modules/row-level-permission-predicate/dtos/row-level-permission-predicate.dto';
import { type UpsertRowLevelPermissionPredicatesResultDTO } from 'src/engine/metadata-modules/row-level-permission-predicate/dtos/upsert-row-level-permission-predicates-result.dto';
import {
  ROW_LEVEL_PERMISSION_RULES_NOT_AVAILABLE_MESSAGE,
  RowLevelPermissionPredicateException,
  RowLevelPermissionPredicateExceptionCode,
} from 'src/engine/metadata-modules/row-level-permission-predicate/exceptions/row-level-permission-predicate.exception';

// BanglaCRM has no row-level permission rules: reads are always empty and
// writes are rejected.
@Injectable()
export class RowLevelPermissionPredicateService {
  async findByWorkspaceId(
    _workspaceId: string,
  ): Promise<RowLevelPermissionPredicateDTO[]> {
    return [];
  }

  async findByRoleAndObject(
    _workspaceId: string,
    _roleId: string,
    _objectMetadataId: string,
  ): Promise<RowLevelPermissionPredicateDTO[]> {
    return [];
  }

  async findById(
    _id: string,
    _workspaceId: string,
  ): Promise<RowLevelPermissionPredicateDTO | null> {
    return null;
  }

  async upsertRowLevelPermissionPredicates({
    input,
  }: {
    workspaceId: string;
    input: UpsertRowLevelPermissionPredicatesInput;
  }): Promise<UpsertRowLevelPermissionPredicatesResultDTO> {
    // Clearing the rules of a role is allowed: there are none to clear
    if (
      (input.predicates ?? []).length === 0 &&
      (input.predicateGroups ?? []).length === 0
    ) {
      return { predicates: [], predicateGroups: [] };
    }

    throw new RowLevelPermissionPredicateException(
      ROW_LEVEL_PERMISSION_RULES_NOT_AVAILABLE_MESSAGE,
      RowLevelPermissionPredicateExceptionCode.ROW_LEVEL_PERMISSION_FEATURE_DISABLED,
    );
  }
}
