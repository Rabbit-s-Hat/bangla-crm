import { type ObjectRecordEvent } from 'twenty-shared/database-events';

// Removes the internal child-record snapshot, if a producer attached one to
// the event properties, before an event leaves the server
export const omitInheritedReadabilityChildRecords = <
  TEvent extends ObjectRecordEvent,
>(
  event: TEvent,
): TEvent => {
  const properties = event.properties as Record<string, unknown>;

  if (!('inheritedReadabilityChildRecords' in properties)) {
    return event;
  }

  const { inheritedReadabilityChildRecords: _omitted, ...rest } = properties;

  return { ...event, properties: rest } as TEvent;
};
