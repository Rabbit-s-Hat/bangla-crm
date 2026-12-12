import { type UsageEvent } from 'src/engine/core-modules/usage/types/usage-event.type';

// BanglaCRM: what callers pass to UsageRecorderService (AGPL declaration).
export type RecordUsageInput = Omit<
  UsageEvent,
  'periodStart' | 'creditsUsedMicro'
> & {
  creditsUsedMicro?: number;
};
