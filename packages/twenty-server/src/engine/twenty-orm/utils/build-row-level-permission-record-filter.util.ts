import { type RecordGqlOperationFilter } from 'twenty-shared/types';

import { type UserWorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';

// BanglaCRM has no row-level permission rules: no role ever restricts rows
// beyond its object-level permissions
export const buildRowLevelPermissionRecordFilter = (_args: {
  roleIds: string[];
  objectMetadata: FlatObjectMetadata;
  flatRowLevelPermissionPredicateMaps?: unknown;
  flatRowLevelPermissionPredicateGroupMaps?: unknown;
  flatFieldMetadataMaps?: unknown;
  workspaceMember?: UserWorkspaceAuthContext['workspaceMember'];
}): RecordGqlOperationFilter | null => null;
