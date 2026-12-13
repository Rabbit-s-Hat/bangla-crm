import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';
import { type OperationType } from 'src/engine/twenty-orm/repository/permissions.utils';

// BanglaCRM has no per-record grants, so nothing reaches past the role
export const isRecordGrantBeyondRoleAllowed = (_args: {
  flatObjectMetadata: Pick<
    FlatObjectMetadata,
    'readability' | 'isSystem' | 'sharingReach'
  >;
  operationType: OperationType;
  isRecordSharingEnabled: boolean;
}): boolean => false;
