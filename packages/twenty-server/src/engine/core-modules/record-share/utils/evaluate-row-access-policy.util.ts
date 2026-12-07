import { isDefined } from 'twenty-shared/utils';

import { type RecordShareGrant } from 'src/engine/core-modules/record-share/types/record-share-grant.type';
import { type FlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/flat-entity-maps.type';
import { type OrmFlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/orm-flat-field-metadata.type';
import {
  type RowAccessExpression,
  type RowAccessPolicy,
} from 'src/engine/twenty-orm/types/row-access-policy.type';

export type RowAccessRecord = { id: string } & Record<string, unknown>;

// Kept so existing callers compile; BanglaCRM policies never need the share
// or parent lookups
export type RowAccessEvaluationContext<TRecord extends RowAccessRecord> = {
  flatFieldMetadataMaps: FlatEntityMaps<OrmFlatFieldMetadata>;
  shouldIgnoreSoftDeleteDefaultFilter: boolean;
  fetchRecordShares: (args: {
    objectMetadataId: string;
    recordIds: string[];
  }) => Promise<RecordShareGrant[]>;
  resolveRecordIdsReadableThroughParents: (args: {
    expression: Extract<RowAccessExpression, { kind: 'inheritedReadability' }>;
    records: TRecord[];
  }) => Promise<Set<string>>;
};

const readCreatorMemberId = (record: Record<string, unknown>) => {
  const createdBy = record.createdBy as
    | { workspaceMemberId?: string | null }
    | null
    | undefined;

  return (
    createdBy?.workspaceMemberId ??
    (record.createdByWorkspaceMemberId as string | null | undefined) ??
    null
  );
};

const isRecordAdmitted = (
  expression: RowAccessExpression,
  record: RowAccessRecord,
): boolean => {
  switch (expression.kind) {
    case 'and':
      return expression.operands.every((operand) =>
        isRecordAdmitted(operand, record),
      );
    case 'or':
      return expression.operands.some((operand) =>
        isRecordAdmitted(operand, record),
      );
    case 'createdByMember': {
      const creatorMemberId = readCreatorMemberId(record);

      return (
        !isDefined(creatorMemberId) ||
        expression.memberIds.includes(creatorMemberId)
      );
    }
    default:
      // Role filters, record shares and inherited readability are not
      // produced by the BanglaCRM policy builder
      return false;
  }
};

export const evaluateRowAccessPolicy = async <TRecord extends RowAccessRecord>({
  policy,
  records,
}: {
  policy: RowAccessPolicy;
  records: TRecord[];
  context: RowAccessEvaluationContext<TRecord>;
}): Promise<Set<string>> => {
  switch (policy.kind) {
    case 'open':
      return new Set(records.map((record) => record.id));
    case 'denied':
      return new Set();
    case 'gated':
      return new Set(
        records
          .filter((record) => isRecordAdmitted(policy.expression, record))
          .map((record) => record.id),
      );
  }
};
