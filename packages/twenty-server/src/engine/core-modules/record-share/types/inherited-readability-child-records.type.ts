// BanglaCRM keeps no inherited-readability snapshots; the type stays so
// event payload code can still strip the (always absent) property.
export type InheritedReadabilityChildRecords = Record<
  string,
  Record<string, unknown>[]
>;

export type InheritedReadabilityChildRecordsCarrier = {
  inheritedReadabilityChildRecords?: InheritedReadabilityChildRecords;
};
