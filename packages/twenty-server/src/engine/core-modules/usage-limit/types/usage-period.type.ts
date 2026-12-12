// BanglaCRM: a half-open time window [periodStart, periodEnd) that usage limits are counted over.
export type UsagePeriod = {
  periodStart: Date;
  periodEnd: Date;
};
