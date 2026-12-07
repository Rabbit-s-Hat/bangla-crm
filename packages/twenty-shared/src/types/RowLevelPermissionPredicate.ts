import { type RowLevelPermissionPredicateOperand } from '@/types/RowLevelPermissionPredicateOperand';
import { type RowLevelPermissionPredicateValue } from '@/types/RowLevelPermissionPredicateValue';

// Mirrors the core."rowLevelPermissionPredicate" table
export type RowLevelPermissionPredicate = {
  id: string;
  roleId: string;
  objectMetadataId: string;
  fieldMetadataId: string;
  operand: RowLevelPermissionPredicateOperand;
  value: RowLevelPermissionPredicateValue;
  subFieldName: string | null;
  workspaceMemberFieldMetadataId: string | null;
  workspaceMemberSubFieldName: string | null;
  rowLevelPermissionPredicateGroupId: string | null;
};
