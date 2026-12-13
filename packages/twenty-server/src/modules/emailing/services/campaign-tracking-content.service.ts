import { Injectable } from '@nestjs/common';

import { type EmailingDomainEmailTemplate } from 'src/engine/core-modules/emailing-domain/drivers/types/emailing-domain-email-template.type';

type TrackedCampaignBatch = {
  template: EmailingDomainEmailTemplate;
  replacementsByDeliveryId: Map<string, Record<string, string>>;
};

type TrackingRecipient = {
  deliveryId: string;
  email: string;
  replacements: Record<string, string>;
};

type PrepareBatchArgs = {
  workspaceId: string;
  emailingDomainId: string;
  template: EmailingDomainEmailTemplate;
  plainTextSourceHtml: string;
  variableNames: string[];
  recipients: TrackingRecipient[];
};

// BanglaCRM: Twenty's campaign open/click tracking is Enterprise-licensed and not part of this build. This AGPL
// replacement sends campaign content as written, with no tracking pixels or rewritten links.
@Injectable()
export class CampaignTrackingContentService {
  async prepareBatch({
    template,
    recipients,
  }: PrepareBatchArgs): Promise<TrackedCampaignBatch> {
    return {
      template,
      replacementsByDeliveryId: new Map(
        recipients.map(({ deliveryId, replacements }) => [
          deliveryId,
          replacements,
        ]),
      ),
    };
  }
}
