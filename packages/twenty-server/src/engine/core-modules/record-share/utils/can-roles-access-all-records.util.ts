// A member with several roles only sees everything when every one of their
// roles grants access to all records
export const canRolesAccessAllRecords = ({
  roleIds,
  roleIdsWithAllRecordsAccess,
}: {
  roleIds: string[];
  roleIdsWithAllRecordsAccess: string[];
}): boolean =>
  roleIds.length > 0 &&
  roleIds.every((roleId) => roleIdsWithAllRecordsAccess.includes(roleId));
