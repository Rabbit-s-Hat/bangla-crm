import { type RowLevelPermissionPredicateGroupLogicalOperator } from '@/types/RowLevelPermissionPredicateGroupLogicalOperator';

// Mirrors the core."rowLevelPermissionPredicateGroup" table
export type RowLevelPermissionPredicateGroup = {
  id: string;
  roleId: string;
  objectMetadataId: string;
  logicalOperator: RowLevelPermissionPredicateGroupLogicalOperator;
  parentRowLevelPermissionPredicateGroupId: string | null;
  positionInRowLevelPermissionPredicateGroup: number | null;
};
