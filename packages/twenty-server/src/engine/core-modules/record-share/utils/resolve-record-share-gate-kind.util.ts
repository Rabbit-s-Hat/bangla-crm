import { MetadataReadability } from 'twenty-shared/types';
import { assertUnreachable } from 'twenty-shared/utils';

export type RecordShareGateKind = 'open' | 'deny' | 'private';

// BanglaCRM readability: INHERITED is treated like OPEN (object-level role
// permission decides), PRIVATE means "records I created"
export const resolveRecordShareGateKind = ({
  readability,
  isOwningApplication,
}: {
  readability: MetadataReadability;
  isOwningApplication: boolean;
}): RecordShareGateKind => {
  if (isOwningApplication) {
    return readability === MetadataReadability.SYSTEM ? 'deny' : 'open';
  }

  switch (readability) {
    case MetadataReadability.OPEN:
    case MetadataReadability.INHERITED:
      return 'open';
    case MetadataReadability.SYSTEM:
    case MetadataReadability.APPLICATION:
      return 'deny';
    case MetadataReadability.PRIVATE:
      return 'private';
    default:
      return assertUnreachable(readability);
  }
};
