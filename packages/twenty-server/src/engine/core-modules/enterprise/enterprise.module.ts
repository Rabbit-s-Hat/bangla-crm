import { Module } from '@nestjs/common';

import { EnterprisePlanService } from 'src/engine/core-modules/enterprise/services/enterprise-plan.service';

// BanglaCRM: AGPL replacement for Twenty's Enterprise module (no key validation, no licence server calls).
@Module({
  providers: [EnterprisePlanService],
  exports: [EnterprisePlanService],
})
export class EnterpriseModule {}
