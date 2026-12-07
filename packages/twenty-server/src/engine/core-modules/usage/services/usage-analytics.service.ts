import { Injectable } from '@nestjs/common';

import { type UsageOperationType } from 'src/engine/core-modules/usage/enums/usage-operation-type.enum';
import { type UsageResourceType } from 'src/engine/core-modules/usage/enums/usage-resource-type.enum';
import { type UsageUnit } from 'src/engine/core-modules/usage/enums/usage-unit.enum';
import { type UsageConsumptionRow } from 'src/engine/core-modules/usage/types/usage-consumption-row.type';
import { type UsageConsumptionTotals } from 'src/engine/core-modules/usage/types/usage-consumption-totals.type';
import { type UsagePeriodAnchor } from 'src/engine/core-modules/usage/types/usage-period-anchor.type';
import { type SpenderType } from 'src/engine/core-modules/usage-limit/types/spender-type.type';

// BanglaCRM: Twenty's usage analytics read ClickHouse and are Enterprise-licensed. With no usage recorded
// (see UsageRecorderService) every consumption is zero, which this AGPL replacement reports directly.
@Injectable()
export class UsageAnalyticsService {
  async getConsumptionRowsForAllScopes(_args: {
    workspaceId: string;
    resourceType: UsageResourceType;
    periodStart: Date;
    periodEnd: Date;
    periodAnchor: UsagePeriodAnchor;
  }): Promise<UsageConsumptionRow[]> {
    return [];
  }

  async getConsumptionTotalsForScope(_args: {
    workspaceId: string;
    resourceType: UsageResourceType;
    operationType: UsageOperationType;
    unit: UsageUnit | null;
    spenderType: SpenderType;
    spenderId: string | null;
    periodStart: Date;
    periodEnd: Date;
    periodAnchor: UsagePeriodAnchor;
  }): Promise<UsageConsumptionTotals> {
    return { creditsUsedMicro: 0, quantity: 0 };
  }

  // Recurring app charges already billed in a period: none are recorded.
  async getChargedRecurringKeys(_args: {
    workspaceId: string;
    periodStart: Date;
  }): Promise<Set<string>> {
    return new Set();
  }

  async getCreditsUsedMicroForBillingPeriod(_args: {
    workspaceId: string;
    periodStart: Date;
  }): Promise<number> {
    return 0;
  }
}
