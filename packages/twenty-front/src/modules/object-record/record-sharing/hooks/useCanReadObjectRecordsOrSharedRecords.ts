import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { useObjectPermissionsForObject } from '@/object-record/hooks/useObjectPermissionsForObject';

// BanglaCRM has no record sharing: a record is readable only when the
// current role can read its object
export const useCanReadObjectRecordsOrSharedRecords = (
  objectMetadataItem: Pick<
    EnrichedObjectMetadataItem,
    'id' | 'isSystem' | 'readability' | 'sharingReach'
  >,
): boolean => {
  const objectPermissions = useObjectPermissionsForObject(
    objectMetadataItem.id,
  );

  return objectPermissions.canReadObjectRecords;
};
