import { Module } from '@nestjs/common';

import { UsageAnalyticsService } from 'src/engine/core-modules/usage/services/usage-analytics.service';

// BanglaCRM: AGPL replacement module (no ClickHouse analytics).
@Module({
  providers: [UsageAnalyticsService],
  exports: [UsageAnalyticsService],
})
export class UsageAnalyticsModule {}
