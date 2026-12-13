import { registerEnumType } from '@nestjs/graphql';

// BanglaCRM: enterprise SSO (SAML/OIDC identity providers) is Enterprise-licensed in Twenty and not part of this
// build. These GraphQL enums keep the public schema the front end reads unchanged; SSO lists are always empty.
export enum IdentityProviderType {
  OIDC = 'OIDC',
  SAML = 'SAML',
}

registerEnumType(IdentityProviderType, {
  name: 'IdentityProviderType',
});

export enum SsoIdentityProviderStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Error = 'Error',
}

registerEnumType(SsoIdentityProviderStatus, {
  name: 'SSOIdentityProviderStatus',
});
