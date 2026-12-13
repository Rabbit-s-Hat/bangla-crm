import { type UsagePeriod } from 'src/engine/core-modules/usage-limit/types/usage-period.type';

// BanglaCRM: the current UTC day.
export const getCalendarDayPeriod = (now: Date): UsagePeriod => {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const day = now.getUTCDate();

  return {
    periodStart: new Date(Date.UTC(year, month, day)),
    periodEnd: new Date(Date.UTC(year, month, day + 1)),
  };
};
