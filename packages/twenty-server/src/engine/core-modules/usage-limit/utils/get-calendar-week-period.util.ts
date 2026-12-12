import { type UsagePeriod } from 'src/engine/core-modules/usage-limit/types/usage-period.type';

const DAYS_IN_WEEK = 7;

// BanglaCRM: the current UTC week, Monday to Monday.
export const getCalendarWeekPeriod = (now: Date): UsagePeriod => {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  // getUTCDay: Sunday = 0 ... Saturday = 6; shift so Monday = 0.
  const mondayDate = now.getUTCDate() - ((now.getUTCDay() + 6) % DAYS_IN_WEEK);

  return {
    periodStart: new Date(Date.UTC(year, month, mondayDate)),
    periodEnd: new Date(Date.UTC(year, month, mondayDate + DAYS_IN_WEEK)),
  };
};
