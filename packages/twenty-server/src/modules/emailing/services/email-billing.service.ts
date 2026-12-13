import { Injectable } from '@nestjs/common';

import { UsageLimitQuotaService } from 'src/engine/core-modules/usage-limit/services/usage-limit-quota.service';
import { UsageOperationType } from 'src/engine/core-modules/usage/enums/usage-operation-type.enum';
import { UsageResourceType } from 'src/engine/core-modules/usage/enums/usage-resource-type.enum';
import { UsageUnit } from 'src/engine/core-modules/usage/enums/usage-unit.enum';
import { UsageRecorderService } from 'src/engine/core-modules/usage/services/usage-recorder.service';
import { type UsageSpenders } from 'src/engine/core-modules/usage/types/usage-spenders.type';
import { computeEmailCreditsUsedMicro } from 'src/modules/emailing/utils/compute-email-credits-used-micro.util';

type EmailUsageScope = {
  workspaceId: string;
  spenders: UsageSpenders;
};

type EmailSendScope = EmailUsageScope & { emailCount?: number };

@Injectable()
export class EmailBillingService {
  constructor(
    private readonly usageRecorderService: UsageRecorderService,
    private readonly usageLimitQuotaService: UsageLimitQuotaService,
  ) {}

  // BanglaCRM has no billing: sending email is never refused for credits or subscription.
  async validateEmailSendOrThrow(_scope: EmailSendScope): Promise<void> {}

  async billSentEmails({
    workspaceId,
    sentEmailCount,
    spenders,
  }: EmailUsageScope & { sentEmailCount: number }): Promise<void> {
    if (sentEmailCount <= 0) {
      return;
    }

    const creditsUsedMicro = computeEmailCreditsUsedMicro(sentEmailCount);

    await this.usageLimitQuotaService.consumeQuota({
      workspaceId,
      resourceType: UsageResourceType.EMAIL,
      operationType: UsageOperationType.EMAIL_SEND,
      spenders,
      cost: { creditsUsedMicro, quantity: sentEmailCount },
    });

    await this.usageRecorderService.record(workspaceId, [
      {
        resourceType: UsageResourceType.EMAIL,
        operationType: UsageOperationType.EMAIL_SEND,
        creditsUsedMicro,
        quantity: sentEmailCount,
        unit: UsageUnit.INVOCATION,
        spenders,
      },
    ]);
  }
}
