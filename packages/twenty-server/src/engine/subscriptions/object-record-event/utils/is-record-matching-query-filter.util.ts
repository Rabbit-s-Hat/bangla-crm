import { isObject } from '@sniptt/guards';
import {
  FieldMetadataType,
  type ActorFilter,
  type AddressFilter,
  type AndObjectRecordFilter,
  type ArrayFilter,
  type BooleanFilter,
  type CurrencyFilter,
  type DateFilter,
  type EmailsFilter,
  type FilesFilter,
  type FloatFilter,
  type FullNameFilter,
  type LinksFilter,
  type MultiSelectFilter,
  type NotObjectRecordFilter,
  type OrObjectRecordFilter,
  type PhonesFilter,
  type RatingFilter,
  type RawJsonFilter,
  type RecordGqlOperationFilter,
  type RichTextFilter,
  type SelectFilter,
  type StringFilter,
  type TSVectorFilter,
  type UUIDFilter,
} from 'twenty-shared/types';
import {
  computeRelationGqlFieldJoinColumnName,
  isDefined,
  isEmptyObject,
  isMatchingArrayFilter,
  isMatchingBooleanFilter,
  isMatchingCurrencyFilter,
  isMatchingDateFilter,
  isMatchingFilesFilter,
  isMatchingFloatFilter,
  isMatchingMultiSelectFilter,
  isMatchingRatingFilter,
  isMatchingRawJsonFilter,
  isMatchingRichTextFilter,
  isMatchingSelectFilter,
  isMatchingStringFilter,
  isMatchingTSVectorFilter,
  isMatchingUUIDFilter,
} from 'twenty-shared/utils';

import { getFlatFieldsFromFlatObjectMetadata } from 'src/engine/api/graphql/workspace-schema-builder/utils/get-flat-fields-for-flat-object-metadata.util';
import { type FlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/flat-entity-maps.type';
import { findFlatEntityByIdInFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/utils/find-flat-entity-by-id-in-flat-entity-maps.util';
import { type FlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/flat-field-metadata.type';
import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';

// Server-side port of the AGPL frontend matcher
// (twenty-front/src/modules/object-record/record-filter/utils/isRecordMatchingFilter.ts),
// used to decide whether an object record event matches a live query's GraphQL filter.

type SelectOptionLike = { value: string; position: number };

type RecordLike = Record<string, unknown>;

type MatchingContext = {
  flatFieldMetadataMaps: FlatEntityMaps<FlatFieldMetadata>;
  flatObjectMetadataMaps?: FlatEntityMaps<FlatObjectMetadata>;
  isWithinNegatedFilter: boolean;
};

const UUID_FILTER_OPERATOR_KEYS = new Set<string>([
  'eq',
  'gt',
  'gte',
  'in',
  'is',
  'lt',
  'lte',
  'neq',
]);

const isAndFilter = (
  filter: RecordGqlOperationFilter,
): filter is AndObjectRecordFilter => 'and' in filter && !!filter.and;

const isOrFilter = (
  filter: RecordGqlOperationFilter,
): filter is OrObjectRecordFilter => 'or' in filter && !!filter.or;

const isNotFilter = (
  filter: RecordGqlOperationFilter,
): filter is NotObjectRecordFilter => 'not' in filter && !!filter.not;

const isImplicitAndFilter = (filter: RecordGqlOperationFilter) =>
  Object.keys(filter).length > 1;

// Either UUID operators on the related id, or nested field filters traversing a relation.
const isNestedRelationFilter = (
  filterValue: unknown,
): filterValue is RecordGqlOperationFilter =>
  isObject(filterValue) &&
  Object.keys(filterValue).some((key) => !UUID_FILTER_OPERATOR_KEYS.has(key));

// True when the filter explicitly constrains deletedAt (at this object's level,
// through and / or / not), which disables the soft-delete default.
const isFilterMentioningDeletedAt = (filter: unknown): boolean => {
  if (Array.isArray(filter)) {
    return filter.some(isFilterMentioningDeletedAt);
  }

  if (!isObject(filter)) {
    return false;
  }

  return Object.entries(filter).some(([key, value]) => {
    if (key === 'deletedAt') {
      return true;
    }

    if (key === 'and' || key === 'or' || key === 'not') {
      return isFilterMentioningDeletedAt(value);
    }

    return false;
  });
};

const getJoinColumnName = (field: FlatFieldMetadata): string | undefined => {
  if (
    field.type !== FieldMetadataType.RELATION &&
    field.type !== FieldMetadataType.MORPH_RELATION
  ) {
    return undefined;
  }

  const settings = field.settings as { joinColumnName?: string | null } | null;

  return (
    settings?.joinColumnName ??
    computeRelationGqlFieldJoinColumnName({ name: field.name })
  );
};

// Event payloads may carry { company: { id } } without companyId.
const getJoinColumnValue = ({
  record,
  joinColumnName,
  fieldName,
}: {
  record: RecordLike;
  joinColumnName: string;
  fieldName: string;
}) => {
  if (record[joinColumnName] !== undefined) {
    return record[joinColumnName] as string;
  }

  const relationRecord = record[fieldName];

  // The shared UUID matcher is typed for strings but handles null at runtime,
  // as in the frontend matcher this code is ported from
  return (
    isObject(relationRecord)
      ? ((relationRecord as RecordLike).id ?? null)
      : (relationRecord ?? null)
  ) as string;
};

// To-many values are an array or a connection ({ edges: [{ node }] }).
const getLoadedRelationRecords = (relationRecord: object): unknown[] => {
  if (Array.isArray(relationRecord)) {
    return relationRecord;
  }

  const edges = (relationRecord as { edges?: unknown }).edges;

  if (Array.isArray(edges)) {
    return edges.map((edge) => (isObject(edge) ? edge.node : undefined));
  }

  return [relationRecord];
};

const isRecordMatchingNestedRelationFilter = ({
  relationRecord,
  nestedFilter,
  relationField,
  context,
}: {
  relationRecord: unknown;
  nestedFilter: RecordGqlOperationFilter;
  relationField: FlatFieldMetadata;
  context: MatchingContext;
}): boolean => {
  // A null relation fails the nested predicate (backend NOT EXISTS).
  if (relationRecord === null) {
    return false;
  }

  // Undeterminable sub-predicates (nested record absent from the event payload,
  // or target metadata unavailable) return the negation parity so that the
  // overall filter evaluates to "not matching", whether or not it is nested
  // inside `not`. This is the frontend's choice and the safe one here: a
  // subscriber may miss a live update for a record it could not verify, but it
  // never receives an event for a record that does not match its query.
  if (!isObject(relationRecord)) {
    return context.isWithinNegatedFilter;
  }

  const targetObjectMetadataId = relationField.relationTargetObjectMetadataId;

  const targetFlatObjectMetadata =
    isDefined(targetObjectMetadataId) &&
    isDefined(context.flatObjectMetadataMaps)
      ? findFlatEntityByIdInFlatEntityMaps({
          flatEntityId: targetObjectMetadataId,
          flatEntityMaps: context.flatObjectMetadataMaps,
        })
      : undefined;

  if (!isDefined(targetFlatObjectMetadata)) {
    return context.isWithinNegatedFilter;
  }

  // Matches when any loaded related record does, like the backend EXISTS.
  return getLoadedRelationRecords(relationRecord).some(
    (relatedRecord) =>
      isObject(relatedRecord) &&
      isRecordMatchingFilterWithDefaults({
        record: relatedRecord as RecordLike,
        filter: nestedFilter,
        flatObjectMetadata: targetFlatObjectMetadata,
        shouldIgnoreSoftDeleteDefaultFilter: false,
        context,
      }),
  );
};

const findFieldForFilterKey = (
  fields: FlatFieldMetadata[],
  filterKey: string,
): FlatFieldMetadata | undefined =>
  fields.find((field) => field.name === filterKey) ??
  fields.find((field) => getJoinColumnName(field) === filterKey);

const isRecordMatchingLeafFilter = ({
  record,
  filterKey,
  filterValue,
  field,
  context,
}: {
  record: RecordLike;
  filterKey: string;
  filterValue: unknown;
  field: FlatFieldMetadata;
  context: MatchingContext;
}): boolean => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const value = record[filterKey] as any;
  const options = field.options as SelectOptionLike[] | null;

  switch (field.type) {
    case FieldMetadataType.RATING:
      return isMatchingRatingFilter({
        ratingFilter: filterValue as RatingFilter,
        value,
        options,
      });
    case FieldMetadataType.TEXT:
      return isMatchingStringFilter({
        stringFilter: filterValue as StringFilter,
        value,
      });
    case FieldMetadataType.RICH_TEXT:
      return isMatchingRichTextFilter({
        richTextFilter: filterValue as RichTextFilter,
        value,
      });
    case FieldMetadataType.SELECT:
      return isMatchingSelectFilter({
        selectFilter: filterValue as SelectFilter,
        value,
        options,
      });
    case FieldMetadataType.MULTI_SELECT:
      return isMatchingMultiSelectFilter({
        multiSelectFilter: filterValue as MultiSelectFilter,
        value,
      });
    case FieldMetadataType.ARRAY:
      return isMatchingArrayFilter({
        arrayFilter: filterValue as ArrayFilter,
        value,
      });
    case FieldMetadataType.RAW_JSON:
      return isMatchingRawJsonFilter({
        rawJsonFilter: filterValue as RawJsonFilter,
        value,
      });
    case FieldMetadataType.FILES:
      return isMatchingFilesFilter({
        filesFilter: filterValue as FilesFilter,
        value,
      });
    case FieldMetadataType.FULL_NAME: {
      const fullNameFilter = filterValue as FullNameFilter;

      return (
        (fullNameFilter.firstName === undefined ||
          isMatchingStringFilter({
            stringFilter: fullNameFilter.firstName,
            value: value?.firstName,
          })) &&
        (fullNameFilter.lastName === undefined ||
          isMatchingStringFilter({
            stringFilter: fullNameFilter.lastName,
            value: value?.lastName,
          }))
      );
    }
    case FieldMetadataType.ADDRESS: {
      const addressFilter = filterValue as AddressFilter;
      const keys = [
        'addressStreet1',
        'addressStreet2',
        'addressCity',
        'addressState',
        'addressCountry',
        'addressPostcode',
      ] as const;

      return keys.some((key) => {
        const subFilter = addressFilter[key];

        return (
          subFilter !== undefined &&
          isMatchingStringFilter({
            stringFilter: subFilter,
            value: value?.[key],
          })
        );
      });
    }
    case FieldMetadataType.LINKS: {
      const linksFilter = filterValue as LinksFilter;
      const keys = ['primaryLinkLabel', 'primaryLinkUrl'] as const;

      return keys.some((key) => {
        const subFilter = linksFilter[key];

        return (
          subFilter !== undefined &&
          isMatchingStringFilter({
            stringFilter: subFilter,
            value: value?.[key],
          })
        );
      });
    }
    case FieldMetadataType.DATE:
    case FieldMetadataType.DATE_TIME:
      return isMatchingDateFilter({
        dateFilter: filterValue as DateFilter,
        value,
      });
    case FieldMetadataType.NUMBER:
    case FieldMetadataType.NUMERIC:
    case FieldMetadataType.POSITION:
      return isMatchingFloatFilter({
        floatFilter: filterValue as FloatFilter,
        value,
      });
    case FieldMetadataType.UUID:
      return isMatchingUUIDFilter({
        uuidFilter: filterValue as UUIDFilter,
        value,
      });
    case FieldMetadataType.BOOLEAN:
      return isMatchingBooleanFilter({
        booleanFilter: filterValue as BooleanFilter,
        value,
      });
    case FieldMetadataType.CURRENCY:
      return isMatchingCurrencyFilter({
        currencyFilter: filterValue as CurrencyFilter,
        value,
      });
    case FieldMetadataType.ACTOR: {
      const actorFilter = filterValue as ActorFilter;

      if (isDefined(actorFilter.workspaceMemberId)) {
        return isMatchingUUIDFilter({
          uuidFilter: actorFilter.workspaceMemberId,
          value: value?.workspaceMemberId,
        });
      }

      if (isDefined(actorFilter.source)) {
        return isMatchingSelectFilter({
          selectFilter: actorFilter.source,
          value: value?.source,
        });
      }

      return (
        actorFilter.name === undefined ||
        isMatchingStringFilter({
          stringFilter: actorFilter.name,
          value: value?.name,
        })
      );
    }
    case FieldMetadataType.EMAILS: {
      const emailsFilter = filterValue as EmailsFilter;

      if (emailsFilter.primaryEmail === undefined) {
        return false;
      }

      return isMatchingStringFilter({
        stringFilter: emailsFilter.primaryEmail,
        value: value?.primaryEmail,
      });
    }
    case FieldMetadataType.PHONES: {
      const phonesFilter = filterValue as PhonesFilter;

      if (phonesFilter.primaryPhoneNumber === undefined) {
        return false;
      }

      return isMatchingStringFilter({
        stringFilter: phonesFilter.primaryPhoneNumber,
        value: value?.primaryPhoneNumber,
      });
    }
    case FieldMetadataType.RELATION:
    case FieldMetadataType.MORPH_RELATION: {
      const joinColumnName = getJoinColumnName(field);

      if (filterKey === joinColumnName && filterKey !== field.name) {
        return isMatchingUUIDFilter({
          uuidFilter: filterValue as UUIDFilter,
          value: getJoinColumnValue({
            record,
            joinColumnName: filterKey,
            fieldName: field.name,
          }),
        });
      }

      if (
        field.type === FieldMetadataType.RELATION &&
        isNestedRelationFilter(filterValue)
      ) {
        return isRecordMatchingNestedRelationFilter({
          relationRecord: record[filterKey],
          nestedFilter: filterValue,
          relationField: field,
          context,
        });
      }

      if (!isObject(value) && isDefined(joinColumnName)) {
        // Relation object not in the payload: fall back to the join column.
        return isMatchingUUIDFilter({
          uuidFilter: filterValue as UUIDFilter,
          value: getJoinColumnValue({
            record,
            joinColumnName,
            fieldName: field.name,
          }),
        });
      }

      return isMatchingUUIDFilter({
        uuidFilter: filterValue as UUIDFilter,
        value: value?.id ?? null,
      });
    }
    case FieldMetadataType.TS_VECTOR:
      return isMatchingTSVectorFilter({
        tsVectorFilter: filterValue as TSVectorFilter,
        value,
      });
    default:
      // Unsupported field type: undeterminable, see parity note above.
      return context.isWithinNegatedFilter;
  }
};

const isRecordMatchingFilterInternal = ({
  record,
  filter,
  fields,
  context,
}: {
  record: RecordLike;
  filter: RecordGqlOperationFilter;
  fields: FlatFieldMetadata[];
  context: MatchingContext;
}): boolean => {
  if (!isObject(filter) || Object.keys(filter).length === 0) {
    return true;
  }

  const recurse = (
    subFilter: RecordGqlOperationFilter,
    subContext: MatchingContext = context,
  ) =>
    isRecordMatchingFilterInternal({
      record,
      filter: subFilter,
      fields,
      context: subContext,
    });

  if (isImplicitAndFilter(filter)) {
    return Object.entries(filter).every(([filterKey, value]) =>
      recurse({ [filterKey]: value } as RecordGqlOperationFilter),
    );
  }

  if (isAndFilter(filter)) {
    const filterValue = filter.and;

    if (!Array.isArray(filterValue)) {
      return context.isWithinNegatedFilter;
    }

    return filterValue.every((andFilter) => recurse(andFilter));
  }

  if (isOrFilter(filter)) {
    const filterValue = filter.or;

    if (Array.isArray(filterValue)) {
      return (
        filterValue.length === 0 ||
        filterValue.some((orFilter) => recurse(orFilter))
      );
    }

    if (isObject(filterValue)) {
      // The API considers "or" with an object as an "and"
      return recurse(filterValue as RecordGqlOperationFilter);
    }

    return context.isWithinNegatedFilter;
  }

  if (isNotFilter(filter)) {
    const filterValue = filter.not;

    return (
      !isDefined(filterValue) ||
      isEmptyObject(filterValue) ||
      !recurse(filterValue, {
        ...context,
        isWithinNegatedFilter: !context.isWithinNegatedFilter,
      })
    );
  }

  const [filterKey, filterValue] = Object.entries(filter)[0];

  if (!isDefined(filterValue) || isEmptyObject(filterValue)) {
    return true;
  }

  const field = findFieldForFilterKey(fields, filterKey);

  if (!isDefined(field)) {
    // Unknown field: undeterminable, see parity note above.
    return context.isWithinNegatedFilter;
  }

  return isRecordMatchingLeafFilter({
    record,
    filterKey,
    filterValue,
    field,
    context,
  });
};

const isRecordMatchingFilterWithDefaults = ({
  record,
  filter,
  flatObjectMetadata,
  shouldIgnoreSoftDeleteDefaultFilter,
  context,
}: {
  record: RecordLike;
  filter: RecordGqlOperationFilter;
  flatObjectMetadata: FlatObjectMetadata;
  shouldIgnoreSoftDeleteDefaultFilter: boolean;
  context: MatchingContext;
}): boolean => {
  // Soft-delete default, like the GraphQL API: a soft-deleted record only
  // matches when the filter explicitly constrains deletedAt (or the caller
  // asks to ignore the default, e.g. for DELETED / RESTORED events).
  if (
    !shouldIgnoreSoftDeleteDefaultFilter &&
    isDefined(record.deletedAt) &&
    !isFilterMentioningDeletedAt(filter)
  ) {
    return false;
  }

  const fields = getFlatFieldsFromFlatObjectMetadata(
    flatObjectMetadata,
    context.flatFieldMetadataMaps,
  );

  return isRecordMatchingFilterInternal({
    record,
    filter,
    fields,
    context,
  });
};

export const isRecordMatchingQueryFilter = ({
  record,
  filter,
  flatObjectMetadata,
  flatFieldMetadataMaps,
  flatObjectMetadataMaps,
  shouldIgnoreSoftDeleteDefaultFilter = false,
}: {
  record: object;
  filter: RecordGqlOperationFilter;
  flatObjectMetadata: FlatObjectMetadata;
  flatFieldMetadataMaps: FlatEntityMaps<FlatFieldMetadata>;
  flatObjectMetadataMaps?: FlatEntityMaps<FlatObjectMetadata>;
  shouldIgnoreSoftDeleteDefaultFilter?: boolean;
}): boolean => {
  if (!isObject(record)) {
    return false;
  }

  return isRecordMatchingFilterWithDefaults({
    record: record as RecordLike,
    filter: filter ?? {},
    flatObjectMetadata,
    shouldIgnoreSoftDeleteDefaultFilter,
    context: {
      flatFieldMetadataMaps,
      flatObjectMetadataMaps,
      isWithinNegatedFilter: false,
    },
  });
};
