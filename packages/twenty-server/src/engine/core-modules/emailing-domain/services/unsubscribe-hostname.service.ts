import { Injectable } from '@nestjs/common';

import { type EmailingDomainEntity } from 'src/engine/core-modules/emailing-domain/emailing-domain.entity';

// BanglaCRM: Twenty's unsubscribe-hostname provisioning (Cloudflare custom hostnames) is Enterprise-licensed and
// not part of this build. This AGPL replacement does nothing: unsubscribe links use the instance's own URL.
@Injectable()
export class UnsubscribeHostnameService {
  async sync(
    _workspaceId: string,
    _emailingDomainId: string,
    _options: { provision: boolean },
  ): Promise<void> {
    return;
  }

  async deprovision(_emailingDomain: EmailingDomainEntity): Promise<void> {
    return;
  }

  async withDnsRecords(
    emailingDomain: EmailingDomainEntity,
  ): Promise<EmailingDomainEntity> {
    return emailingDomain;
  }
}
