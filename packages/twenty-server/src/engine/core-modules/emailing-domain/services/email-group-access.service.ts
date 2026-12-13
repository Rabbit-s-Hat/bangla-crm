import { Injectable } from '@nestjs/common';

import { COMMUNITY_EMAILING_DOMAIN_DRIVERS } from 'src/engine/core-modules/emailing-domain/constants/community-emailing-domain-drivers.constant';
import { EmailGroupAccessException } from 'src/engine/core-modules/emailing-domain/exceptions/email-group-access.exception';
import { TwentyConfigService } from 'src/engine/core-modules/twenty-config/twenty-config.service';

// BanglaCRM: AGPL replacement for Twenty's Enterprise-licensed check. Email groups work with the community
// emailing-domain drivers (the same allowance Twenty gives without an Enterprise plan); other drivers are off.
@Injectable()
export class EmailGroupAccessService {
  constructor(private readonly twentyConfigService: TwentyConfigService) {}

  validateEmailGroupAccessOrThrow(): void {
    if (
      COMMUNITY_EMAILING_DOMAIN_DRIVERS.includes(
        this.twentyConfigService.get('EMAILING_DOMAIN_DRIVER'),
      )
    ) {
      return;
    }

    throw new EmailGroupAccessException(
      'This email group driver is not available in BanglaCRM',
    );
  }
}
