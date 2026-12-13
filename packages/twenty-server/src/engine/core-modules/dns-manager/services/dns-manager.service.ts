import { Injectable } from '@nestjs/common';

import { type DomainValidRecords } from 'src/engine/core-modules/dns-manager/dtos/domain-valid-records';

type DnsManagerOptions = {
  isPublicDomain?: boolean;
};

const NOT_AVAILABLE_MESSAGE =
  'Custom domains managed through Cloudflare are not available in BanglaCRM';

// BanglaCRM: Twenty's Cloudflare custom-hostname manager is Enterprise-licensed and not part of this build.
// This AGPL replacement reports "not configured", so custom/public domain features stay off; self-hosted
// installs serve BanglaCRM on their own domain through the bundled Caddy proxy instead.
@Injectable()
export class DnsManagerService {
  isConfigured(): boolean {
    return false;
  }

  async registerHostname(
    _customDomain: string,
    _options?: DnsManagerOptions,
  ): Promise<void> {
    throw new Error(NOT_AVAILABLE_MESSAGE);
  }

  async getHostnameWithRecords(
    _domain: string,
    _options?: DnsManagerOptions,
  ): Promise<DomainValidRecords | undefined> {
    return undefined;
  }

  async updateHostname(
    _fromHostname: string,
    _toHostname: string,
    _options?: DnsManagerOptions,
  ): Promise<void> {
    throw new Error(NOT_AVAILABLE_MESSAGE);
  }

  async refreshHostname(
    _hostname: string,
    _options?: DnsManagerOptions,
  ): Promise<DomainValidRecords> {
    throw new Error(NOT_AVAILABLE_MESSAGE);
  }

  async deleteHostnameSilently(
    _hostname: string,
    _options?: DnsManagerOptions,
  ): Promise<void> {
    return;
  }

  async isHostnameWorking(
    _hostname: string,
    _options?: DnsManagerOptions,
  ): Promise<boolean> {
    return false;
  }

  async getHostnameId(
    _hostname: string,
    _options?: DnsManagerOptions,
  ): Promise<string | undefined> {
    return undefined;
  }
}
