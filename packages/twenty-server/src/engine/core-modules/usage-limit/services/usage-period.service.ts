import { Injectable, type OnModuleInit } from '@nestjs/common';
import { DiscoveryService } from '@nestjs/core';

import { isDefined } from 'twenty-shared/utils';

import { type CreditAllowanceProvider } from 'src/engine/core-modules/usage-limit/interfaces/credit-allowance-provider.service';
import { type AnchoredPeriodUnit } from 'src/engine/core-modules/usage-limit/types/anchored-period-unit.type';
import { type CalendarPeriodUnit } from 'src/engine/core-modules/usage-limit/types/calendar-period-unit.type';
import { type PeriodUnit } from 'src/engine/core-modules/usage-limit/types/period-unit.type';
import { type UsagePeriod } from 'src/engine/core-modules/usage-limit/types/usage-period.type';
import { findCreditAllowanceProvider } from 'src/engine/core-modules/usage-limit/utils/find-credit-allowance-provider.util';
import { getCalendarDayPeriod } from 'src/engine/core-modules/usage-limit/utils/get-calendar-day-period.util';
import { getCalendarMonthPeriod } from 'src/engine/core-modules/usage-limit/utils/get-calendar-month-period.util';
import { getCalendarWeekPeriod } from 'src/engine/core-modules/usage-limit/utils/get-calendar-week-period.util';
import { isAnchoredPeriodUnit } from 'src/engine/core-modules/usage-limit/utils/is-anchored-period-unit.util';

const CALENDAR_PERIOD_BUILDERS: Record<
  CalendarPeriodUnit,
  (now: Date) => UsagePeriod
> = {
  day: getCalendarDayPeriod,
  week: getCalendarWeekPeriod,
  month: getCalendarMonthPeriod,
};

// BanglaCRM: AGPL implementation of the usage-limit periods. Calendar units are computed from the current UTC time;
// the allowance period comes from whichever CreditAllowanceProvider is registered.
@Injectable()
export class UsagePeriodService implements OnModuleInit {
  private allowanceProvider: CreditAllowanceProvider;

  constructor(private readonly discoveryService: DiscoveryService) {}

  onModuleInit() {
    this.allowanceProvider = findCreditAllowanceProvider(this.discoveryService);
  }

  async hasAllowancePeriod(workspaceId: string): Promise<boolean> {
    const period =
      await this.allowanceProvider.getCreditAllowancePeriod(workspaceId);

    return isDefined(period);
  }

  async findCurrentPeriod({
    workspaceId,
    periodUnit,
  }: {
    workspaceId: string;
    periodUnit: AnchoredPeriodUnit;
  }): Promise<UsagePeriod | null> {
    if (periodUnit === 'allowancePeriod') {
      return this.allowanceProvider.getCreditAllowancePeriod(workspaceId);
    }

    return CALENDAR_PERIOD_BUILDERS[periodUnit](new Date());
  }

  async findCurrentPeriodsByUnit({
    workspaceId,
    periodUnits,
  }: {
    workspaceId: string;
    periodUnits: PeriodUnit[];
  }): Promise<Partial<Record<PeriodUnit, UsagePeriod>>> {
    const result: Partial<Record<PeriodUnit, UsagePeriod>> = {};

    for (const periodUnit of new Set(periodUnits)) {
      if (!isAnchoredPeriodUnit(periodUnit)) {
        continue;
      }

      const period = await this.findCurrentPeriod({ workspaceId, periodUnit });

      if (isDefined(period)) {
        result[periodUnit] = period;
      }
    }

    return result;
  }
}
