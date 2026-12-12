import { type UsagePeriod } from 'src/engine/core-modules/usage-limit/types/usage-period.type';

// BanglaCRM: the current UTC calendar month.
export const getCalendarMonthPeriod = (now: Date): UsagePeriod => {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();

  return {
    periodStart: new Date(Date.UTC(year, month, 1)),
    periodEnd: new Date(Date.UTC(year, month + 1, 1)),
  };
};
