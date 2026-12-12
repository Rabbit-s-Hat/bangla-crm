import { MetadataReadability } from 'twenty-shared/types';

import { buildFieldMapsFromFlatObjectMetadata } from 'src/engine/metadata-modules/flat-field-metadata/utils/build-field-maps-from-flat-object-metadata.util';
import { getFlatObjectMetadataMock } from 'src/engine/metadata-modules/flat-object-metadata/__mocks__/get-flat-object-metadata.mock';
import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';
import {
  type RowAccessCompilationEnvironment,
  type RowAccessPolicyEnvironment,
  type RowAccessPolicySubject,
} from 'src/engine/twenty-orm/types/row-access-policy.type';
import { buildRowAccessPolicy } from 'src/engine/twenty-orm/utils/build-row-access-policy.util';
import { compileRowAccessPolicy } from 'src/engine/twenty-orm/utils/compile-row-access-policy.util';

jest.mock(
  'src/engine/metadata-modules/flat-field-metadata/utils/build-field-maps-from-flat-object-metadata.util',
);

const APPLICATION_ID = 'application-id';
const MEMBER_ID = 'member-id';

const buildObject = (
  id: string,
  readability: MetadataReadability,
): FlatObjectMetadata =>
  getFlatObjectMetadataMock({
    id,
    nameSingular: id,
    namePlural: `${id}s`,
    universalIdentifier: `${id}-universal-identifier`,
    applicationId: APPLICATION_ID,
    isSystem: false,
    readability,
  } as Parameters<typeof getFlatObjectMetadataMock>[0]);

const environment: RowAccessPolicyEnvironment &
  RowAccessCompilationEnvironment = {
  flatFieldMetadataMaps: { byId: {} } as never,
  flatObjectMetadataMaps: { byId: {} } as never,
  recordShareTableExpression: '"workspace"."recordShare"',
  resolveTableExpression: (objectMetadataId) =>
    `"workspace"."${objectMetadataId}"`,
  isRecordSharingEnabled: false,
};

const member: RowAccessPolicySubject = {
  isSystemContext: false,
  objectsPermissions: undefined,
  principalIds: [MEMBER_ID],
  canAccessAllRecords: false,
  isOwningApplication: () => false,
  resolveRowLevelPermissionRecordFilter: () => null,
};

const build = (
  flatObjectMetadata: FlatObjectMetadata,
  subject: RowAccessPolicySubject = member,
) =>
  buildRowAccessPolicy({
    subject,
    environment,
    tableAlias: flatObjectMetadata.nameSingular,
    flatObjectMetadata,
    operationType: 'select',
    depth: 0,
  });

describe('buildRowAccessPolicy (BanglaCRM readability)', () => {
  beforeEach(() => {
    jest.mocked(buildFieldMapsFromFlatObjectMetadata).mockReturnValue({
      fieldIdByName: { createdBy: 'created-by-field-id' },
      fieldIdByJoinColumnName: {},
    });
  });

  it('opens OPEN and INHERITED objects', () => {
    expect(build(buildObject('note', MetadataReadability.OPEN))).toEqual({
      kind: 'open',
    });
    expect(
      build(buildObject('attachment', MetadataReadability.INHERITED)),
    ).toEqual({ kind: 'open' });
  });

  it('denies SYSTEM objects and APPLICATION objects of other applications', () => {
    expect(build(buildObject('internal', MetadataReadability.SYSTEM))).toEqual({
      kind: 'denied',
    });
    expect(build(buildObject('app', MetadataReadability.APPLICATION))).toEqual({
      kind: 'denied',
    });
  });

  it('limits PRIVATE objects to records the member created', () => {
    const policy = build(
      buildObject('workflowRun', MetadataReadability.PRIVATE),
    );

    expect(policy).toEqual({
      kind: 'gated',
      expression: {
        kind: 'createdByMember',
        tableAlias: 'workflowRun',
        memberIds: [MEMBER_ID],
      },
    });

    const compiled = compileRowAccessPolicy({ policy, environment });

    expect(compiled.kind).toBe('gated');
    expect(compiled.kind === 'gated' && compiled.condition.sql).toContain(
      '"workflowRun"."createdByWorkspaceMemberId"',
    );
  });

  it('opens PRIVATE objects to roles with access to all records', () => {
    expect(
      build(buildObject('workflowRun', MetadataReadability.PRIVATE), {
        ...member,
        canAccessAllRecords: true,
      }),
    ).toEqual({ kind: 'open' });
  });

  it('denies PRIVATE objects without a createdBy field', () => {
    jest.mocked(buildFieldMapsFromFlatObjectMetadata).mockReturnValue({
      fieldIdByName: {},
      fieldIdByJoinColumnName: {},
    });

    expect(build(buildObject('secret', MetadataReadability.PRIVATE))).toEqual({
      kind: 'denied',
    });
  });

  it('opens everything in the system context', () => {
    expect(
      build(buildObject('internal', MetadataReadability.SYSTEM), {
        ...member,
        isSystemContext: true,
      }),
    ).toEqual({ kind: 'open' });
  });
});
