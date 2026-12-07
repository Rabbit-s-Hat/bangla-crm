import { FieldMetadataType } from 'twenty-shared/types';

import { createEmptyFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/constant/create-empty-flat-entity-maps.constant';
import { type FlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/flat-entity-maps.type';
import { addFlatEntityToFlatEntityMapsOrThrow } from 'src/engine/metadata-modules/flat-entity/utils/add-flat-entity-to-flat-entity-maps-or-throw.util';
import { getFlatFieldMetadataMock } from 'src/engine/metadata-modules/flat-field-metadata/__mocks__/get-flat-field-metadata.mock';
import { type FlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/flat-field-metadata.type';
import { getFlatObjectMetadataMock } from 'src/engine/metadata-modules/flat-object-metadata/__mocks__/get-flat-object-metadata.mock';
import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';
import { isRecordMatchingQueryFilter } from 'src/engine/subscriptions/object-record-event/utils/is-record-matching-query-filter.util';

const OBJECT_ID = '20202020-0000-4000-8000-000000000001';
const COMPANY_OBJECT_ID = '20202020-0000-4000-8000-000000000002';
const COMPANY_A = '20202020-0000-4000-8000-0000000000aa';
const COMPANY_B = '20202020-0000-4000-8000-0000000000bb';

const makeField = (
  overrides: Partial<FlatFieldMetadata> &
    Pick<FlatFieldMetadata, 'name' | 'type'>,
  objectMetadataId = OBJECT_ID,
): FlatFieldMetadata =>
  getFlatFieldMetadataMock({
    universalIdentifier: `uid-${objectMetadataId}-${overrides.name}`,
    id: `id-${objectMetadataId}-${overrides.name}`,
    objectMetadataId,
    ...overrides,
  });

const companyNameField = makeField(
  { name: 'name', type: FieldMetadataType.TEXT },
  COMPANY_OBJECT_ID,
);

const fields: FlatFieldMetadata[] = [
  makeField({ name: 'id', type: FieldMetadataType.UUID }),
  makeField({ name: 'name', type: FieldMetadataType.TEXT }),
  makeField({ name: 'deletedAt', type: FieldMetadataType.DATE_TIME }),
  makeField({ name: 'closeDate', type: FieldMetadataType.DATE_TIME }),
  makeField({
    name: 'stage',
    type: FieldMetadataType.SELECT,
    options: [
      { id: '1', value: 'NEW', label: 'New', position: 0, color: 'red' },
      { id: '2', value: 'WON', label: 'Won', position: 1, color: 'green' },
    ] as FlatFieldMetadata['options'],
  }),
  makeField({
    name: 'company',
    type: FieldMetadataType.RELATION,
    relationTargetObjectMetadataId: COMPANY_OBJECT_ID,
    settings: {
      relationType: 'MANY_TO_ONE',
      joinColumnName: 'companyId',
    } as FlatFieldMetadata['settings'],
  }),
];

let flatFieldMetadataMaps: FlatEntityMaps<FlatFieldMetadata> =
  createEmptyFlatEntityMaps() as FlatEntityMaps<FlatFieldMetadata>;

for (const flatEntity of [...fields, companyNameField]) {
  flatFieldMetadataMaps = addFlatEntityToFlatEntityMapsOrThrow({
    flatEntity,
    flatEntityMaps: flatFieldMetadataMaps,
  });
}

const flatObjectMetadata = getFlatObjectMetadataMock({
  universalIdentifier: 'uid-opportunity',
  id: OBJECT_ID,
  nameSingular: 'opportunity',
  fieldIds: fields.map((field) => field.id),
});

const companyFlatObjectMetadata = getFlatObjectMetadataMock({
  universalIdentifier: 'uid-company',
  id: COMPANY_OBJECT_ID,
  nameSingular: 'company',
  fieldIds: [companyNameField.id],
});

let flatObjectMetadataMaps: FlatEntityMaps<FlatObjectMetadata> =
  createEmptyFlatEntityMaps() as FlatEntityMaps<FlatObjectMetadata>;

for (const flatEntity of [flatObjectMetadata, companyFlatObjectMetadata]) {
  flatObjectMetadataMaps = addFlatEntityToFlatEntityMapsOrThrow({
    flatEntity,
    flatEntityMaps: flatObjectMetadataMaps,
  });
}

const baseRecord = {
  id: '20202020-0000-4000-8000-000000000101',
  name: 'Big Deal',
  deletedAt: null,
  closeDate: '2026-06-15T00:00:00.000Z',
  stage: 'NEW',
  companyId: COMPANY_A,
};

const match = (
  filter: object,
  record: object = baseRecord,
  shouldIgnoreSoftDeleteDefaultFilter = false,
) =>
  isRecordMatchingQueryFilter({
    record,
    filter,
    flatObjectMetadata,
    flatFieldMetadataMaps,
    flatObjectMetadataMaps,
    shouldIgnoreSoftDeleteDefaultFilter,
  });

describe('isRecordMatchingQueryFilter', () => {
  it('matches any live record with an empty filter', () => {
    expect(match({})).toBe(true);
  });

  it('handles string eq and like', () => {
    expect(match({ name: { eq: 'Big Deal' } })).toBe(true);
    expect(match({ name: { eq: 'Other' } })).toBe(false);
    expect(match({ name: { like: '%Deal%' } })).toBe(true);
    expect(match({ name: { like: 'Small%' } })).toBe(false);
  });

  it('handles and / or / not', () => {
    expect(
      match({
        and: [{ name: { like: '%Big%' } }, { stage: { eq: 'NEW' } }],
      }),
    ).toBe(true);
    expect(
      match({
        and: [{ name: { like: '%Big%' } }, { stage: { eq: 'WON' } }],
      }),
    ).toBe(false);
    expect(
      match({ or: [{ name: { eq: 'Other' } }, { stage: { eq: 'NEW' } }] }),
    ).toBe(true);
    expect(
      match({ or: [{ name: { eq: 'Other' } }, { stage: { eq: 'WON' } }] }),
    ).toBe(false);
    expect(match({ not: { name: { eq: 'Other' } } })).toBe(true);
    expect(match({ not: { name: { eq: 'Big Deal' } } })).toBe(false);
  });

  it('treats several keys as an implicit and', () => {
    expect(match({ name: { eq: 'Big Deal' }, stage: { eq: 'NEW' } })).toBe(
      true,
    );
    expect(match({ name: { eq: 'Big Deal' }, stage: { eq: 'WON' } })).toBe(
      false,
    );
  });

  it('handles select eq / in', () => {
    expect(match({ stage: { in: ['NEW', 'WON'] } })).toBe(true);
    expect(match({ stage: { in: ['WON'] } })).toBe(false);
  });

  it('handles date gte', () => {
    expect(match({ closeDate: { gte: '2026-01-01T00:00:00.000Z' } })).toBe(
      true,
    );
    expect(match({ closeDate: { gte: '2027-01-01T00:00:00.000Z' } })).toBe(
      false,
    );
  });

  it('excludes soft-deleted records by default', () => {
    const deletedRecord = {
      ...baseRecord,
      deletedAt: '2026-07-01T00:00:00.000Z',
    };

    expect(match({}, deletedRecord)).toBe(false);
    expect(match({ name: { eq: 'Big Deal' } }, deletedRecord)).toBe(false);
    expect(match({ not: { name: { eq: 'Other' } } }, deletedRecord)).toBe(
      false,
    );
    expect(match({ deletedAt: { is: 'NOT_NULL' } }, deletedRecord)).toBe(true);
    expect(match({ name: { eq: 'Big Deal' } }, deletedRecord, true)).toBe(
      true,
    );
  });

  it('matches relation filters on the join column', () => {
    expect(match({ companyId: { eq: COMPANY_A } })).toBe(true);
    expect(match({ companyId: { eq: COMPANY_B } })).toBe(false);
    expect(match({ companyId: { in: [COMPANY_B, COMPANY_A] } })).toBe(true);
    expect(
      match(
        { companyId: { eq: COMPANY_A } },
        { ...baseRecord, companyId: undefined, company: { id: COMPANY_A } },
      ),
    ).toBe(true);
    expect(match({ company: { eq: COMPANY_A } })).toBe(true);
  });

  it('matches nested relation filters only when the related record is in the payload', () => {
    const nestedFilter = { company: { name: { eq: 'Acme' } } };

    expect(
      match(nestedFilter, {
        ...baseRecord,
        company: { id: COMPANY_A, name: 'Acme', deletedAt: null },
      }),
    ).toBe(true);
    expect(
      match(nestedFilter, {
        ...baseRecord,
        company: { id: COMPANY_A, name: 'Other', deletedAt: null },
      }),
    ).toBe(false);
    // Related record absent from the payload: undeterminable, not matched
    expect(match(nestedFilter)).toBe(false);
    expect(match({ not: nestedFilter })).toBe(false);
  });

  it('does not match on unknown fields', () => {
    expect(match({ unknownField: { eq: 'x' } })).toBe(false);
  });
});
