import { isDefined } from 'twenty-shared/utils';
import { MetadataReadability } from 'twenty-shared/types';

import { buildFieldMapsFromFlatObjectMetadata } from 'src/engine/metadata-modules/flat-field-metadata/utils/build-field-maps-from-flat-object-metadata.util';
import {
  type RowAccessPolicy,
  type RowAccessPolicyContext,
  type RowAccessPolicyTarget,
} from 'src/engine/twenty-orm/types/row-access-policy.type';
import { isMetadataWritePermitted } from 'src/engine/twenty-orm/utils/is-metadata-write-permitted.util';
import { isObjectOperationPermitted } from 'src/engine/twenty-orm/utils/is-object-operation-permitted.util';

// BanglaCRM (AGPL) row access: object-level role permissions plus the
// object's readability. There is no per-record sharing and no row-level
// permission rules.
//   OPEN / INHERITED -> visible to anyone the role lets read the object
//   SYSTEM           -> never visible outside the system context
//   APPLICATION      -> only the owning application
//   PRIVATE          -> records the member created (plus records without a
//                       creator), or everything for all-records roles
export const buildRowAccessPolicy = ({
  subject,
  environment,
  ...target
}: RowAccessPolicyContext & RowAccessPolicyTarget): RowAccessPolicy => {
  if (subject.isSystemContext) {
    return { kind: 'open' };
  }

  const isOwningApplication = subject.isOwningApplication(
    target.flatObjectMetadata,
  );

  if (
    target.operationType !== 'select' &&
    !isMetadataWritePermitted({
      writability: target.flatObjectMetadata.writability,
      isSystemContext: false,
      isOwningApplication,
    })
  ) {
    return { kind: 'denied' };
  }

  if (
    isDefined(subject.objectsPermissions) &&
    !isObjectOperationPermitted({
      objectMetadata: target.flatObjectMetadata,
      operationType: target.operationType,
      objectsPermissions: subject.objectsPermissions,
    })
  ) {
    return { kind: 'denied' };
  }

  switch (target.flatObjectMetadata.readability) {
    case MetadataReadability.SYSTEM:
      return { kind: 'denied' };
    case MetadataReadability.APPLICATION:
      return isOwningApplication ? { kind: 'open' } : { kind: 'denied' };
    case MetadataReadability.PRIVATE: {
      if (isOwningApplication || subject.canAccessAllRecords) {
        return { kind: 'open' };
      }

      const { fieldIdByName } = buildFieldMapsFromFlatObjectMetadata(
        environment.flatFieldMetadataMaps,
        target.flatObjectMetadata,
      );

      if (
        !isDefined(fieldIdByName['createdBy']) ||
        !isDefined(subject.principalIds)
      ) {
        return { kind: 'denied' };
      }

      return {
        kind: 'gated',
        expression: {
          kind: 'createdByMember',
          tableAlias: target.tableAlias,
          memberIds: subject.principalIds,
        },
      };
    }
    default:
      return { kind: 'open' };
  }
};
