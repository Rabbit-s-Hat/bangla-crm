import { renderHook } from '@testing-library/react';

import { useCanReadObjectRecordsOrSharedRecords } from '@/object-record/record-sharing/hooks/useCanReadObjectRecordsOrSharedRecords';
import {
  MetadataReadability,
  ObjectSharingReach,
} from '~/generated-metadata/graphql';

const mockCanReadObjectRecords = jest.fn();

jest.mock('@/object-record/hooks/useObjectPermissionsForObject', () => ({
  useObjectPermissionsForObject: () => ({
    canReadObjectRecords: mockCanReadObjectRecords(),
  }),
}));

const renderCanRead = () =>
  renderHook(() =>
    useCanReadObjectRecordsOrSharedRecords({
      id: 'object-id',
      isSystem: false,
      readability: MetadataReadability.OPEN,
      sharingReach: ObjectSharingReach.WORKSPACE,
    }),
  ).result.current;

describe('useCanReadObjectRecordsOrSharedRecords', () => {
  it('allows reading when the role can read the object', () => {
    mockCanReadObjectRecords.mockReturnValue(true);

    expect(renderCanRead()).toBe(true);
  });

  it('denies when the role cannot read the object, even if it could be shared', () => {
    mockCanReadObjectRecords.mockReturnValue(false);

    expect(renderCanRead()).toBe(false);
  });
});
