// Value stored in the jsonb "value" column of a row-level permission rule.
// BanglaCRM does not create such rules; the type is kept for API shapes.
export type RelationPredicateValue = {
  isCurrentWorkspaceMemberSelected?: boolean;
  selectedRecordIds: string[];
};

export type RowLevelPermissionPredicateValue =
  | string
  | string[]
  | number
  | boolean
  | RelationPredicateValue
  | Record<string, unknown>
  | null;
