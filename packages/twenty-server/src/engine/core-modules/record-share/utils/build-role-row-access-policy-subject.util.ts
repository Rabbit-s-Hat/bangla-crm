import { EVERYONE_PRINCIPAL_ID } from 'twenty-shared/constants';
import { type ObjectsPermissionsByRoleId } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { type UserWorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import { canRolesAccessAllRecords } from 'src/engine/core-modules/record-share/utils/can-roles-access-all-records.util';
import { type RowAccessPolicySubject } from 'src/engine/twenty-orm/types/row-access-policy.type';

// Subject for code acting as one role (an application, a workflow trigger).
// BanglaCRM has no row-level permission rules: the predicate maps are
// accepted for call-site compatibility and ignored.
export const buildRoleRowAccessPolicySubject = ({
  roleId,
  owningApplicationId,
  rolesPermissions,
  roleIdsWithAllRecordsAccess,
  workspaceMember,
}: {
  roleId: string | undefined;
  owningApplicationId: string | undefined;
  rolesPermissions: ObjectsPermissionsByRoleId;
  roleIdsWithAllRecordsAccess: string[];
  flatRowLevelPermissionPredicateMaps?: unknown;
  flatRowLevelPermissionPredicateGroupMaps?: unknown;
  flatFieldMetadataMaps?: unknown;
  workspaceMember?: UserWorkspaceAuthContext['workspaceMember'];
}): RowAccessPolicySubject => {
  const roleIds = isDefined(roleId) ? [roleId] : [];

  return {
    isSystemContext: false,
    objectsPermissions: isDefined(roleId)
      ? (rolesPermissions[roleId] ?? {})
      : undefined,
    principalIds: [
      EVERYONE_PRINCIPAL_ID,
      ...(isDefined(workspaceMember?.id) ? [workspaceMember.id] : []),
      ...roleIds,
    ],
    canAccessAllRecords: canRolesAccessAllRecords({
      roleIds,
      roleIdsWithAllRecordsAccess,
    }),
    isOwningApplication: (objectMetadata) =>
      isDefined(owningApplicationId) &&
      objectMetadata.applicationId === owningApplicationId,
    resolveRowLevelPermissionRecordFilter: () => null,
  };
};
