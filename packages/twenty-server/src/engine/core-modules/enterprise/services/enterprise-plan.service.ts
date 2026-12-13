import { Injectable } from '@nestjs/common';

// BanglaCRM: this build ships without Twenty's Enterprise-licensed code. This AGPL replacement keeps the
// interface the rest of the server uses and always reports "no Enterprise plan", so every feature that Twenty
// gates behind an Enterprise key stays off.
@Injectable()
export class EnterprisePlanService {
  isValid(): boolean {
    return false;
  }

  async isValidWithFreshToken(): Promise<boolean> {
    return false;
  }

  hasValidSignedEnterpriseKey(): boolean {
    return false;
  }

  hasValidEnterpriseValidityToken(): boolean {
    return false;
  }
}
