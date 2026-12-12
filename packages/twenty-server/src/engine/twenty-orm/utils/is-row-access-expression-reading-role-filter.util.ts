import { type RowAccessExpression } from 'src/engine/twenty-orm/types/row-access-policy.type';

// True when the expression depends on column values an update could change,
// so the repository has to re-check the record after the update
export const isRowAccessExpressionReadingRoleFilter = (
  expression: RowAccessExpression,
): boolean => {
  switch (expression.kind) {
    case 'and':
    case 'or':
      return expression.operands.some(isRowAccessExpressionReadingRoleFilter);
    case 'roleFilter':
    case 'createdByMember':
      return true;
    default:
      return false;
  }
};
