import { randomBytes } from 'node:crypto';

import { assertUnreachable } from 'twenty-shared/utils';

import {
  type CompiledRowAccessPolicy,
  type RowAccessExpression,
  type RowAccessPolicy,
  type RowAccessCompilationEnvironment,
  type SqlCondition,
} from 'src/engine/twenty-orm/types/row-access-policy.type';
import { combineSqlConditions } from 'src/engine/twenty-orm/utils/combine-sql-conditions.util';
import { escapeIdentifier } from 'src/engine/workspace-manager/workspace-migration/utils/remove-sql-injection.util';

export const compileRowAccessPolicy = ({
  policy,
  environment,
}: {
  policy: RowAccessPolicy;
  environment: RowAccessCompilationEnvironment;
}): CompiledRowAccessPolicy =>
  policy.kind === 'gated'
    ? {
        kind: 'gated',
        condition: compileRowAccessExpression({
          expression: policy.expression,
          environment,
        }),
      }
    : policy;

export const compileRowAccessExpression = ({
  expression,
  environment,
}: {
  expression: RowAccessExpression;
  environment: RowAccessCompilationEnvironment;
}): SqlCondition => {
  switch (expression.kind) {
    case 'and':
    case 'or':
      return combineSqlConditions(
        expression.operands.map((operand) =>
          compileRowAccessExpression({ expression: operand, environment }),
        ),
        expression.kind === 'or' ? 'OR' : 'AND',
      );
    case 'roleFilter':
      return expression.condition;
    case 'createdByMember': {
      const parameterName = `createdByMemberIds_${randomBytes(6).toString('hex')}`;
      const column = `${escapeIdentifier(expression.tableAlias)}."createdByWorkspaceMemberId"`;

      return {
        sql: `(${column} = ANY(:${parameterName}) OR ${column} IS NULL)`,
        parameters: { [parameterName]: expression.memberIds },
      };
    }
    case 'recordShared':
    case 'recordNotRestricted':
    case 'inheritedReadability':
      // Record sharing is not part of BanglaCRM; the policy builder never
      // produces these
      throw new Error(
        `Row access expression "${expression.kind}" is not supported`,
      );
    default:
      return assertUnreachable(expression);
  }
};
