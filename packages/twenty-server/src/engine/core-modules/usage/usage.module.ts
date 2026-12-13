import { Module } from '@nestjs/common';

import { UsageRecorderService } from 'src/engine/core-modules/usage/services/usage-recorder.service';
import { UsageAnalyticsModule } from 'src/engine/core-modules/usage/usage-analytics.module';

// BanglaCRM: AGPL replacement for Twenty's Enterprise-licensed usage module (no metering, no usage analytics API).
@Module({
  imports: [UsageAnalyticsModule],
  providers: [UsageRecorderService],
  exports: [UsageAnalyticsModule, UsageRecorderService],
})
export class UsageModule {}
