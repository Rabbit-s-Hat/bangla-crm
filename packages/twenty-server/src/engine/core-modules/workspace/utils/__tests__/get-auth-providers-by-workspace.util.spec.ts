import { getAuthProvidersByWorkspace } from 'src/engine/core-modules/workspace/utils/get-auth-providers-by-workspace.util';
import { type WorkspaceEntity } from 'src/engine/core-modules/workspace/workspace.entity';

describe('getAuthProvidersByWorkspace', () => {
  const mockWorkspace = {
    isGoogleAuthEnabled: true,
    isPasswordAuthEnabled: true,
    isMicrosoftAuthEnabled: false,
  } as unknown as WorkspaceEntity;

  const systemEnabledProviders = {
    google: true,
    magicLink: false,
    password: true,
    microsoft: true,
    sso: [],
  };

  it('combines workspace and system settings', () => {
    expect(
      getAuthProvidersByWorkspace({
        workspace: mockWorkspace,
        systemEnabledProviders,
      }),
    ).toEqual({
      google: true,
      magicLink: false,
      password: true,
      microsoft: false,
      sso: [],
    });
  });

  it('disables a provider that the system does not enable', () => {
    expect(
      getAuthProvidersByWorkspace({
        workspace: mockWorkspace,
        systemEnabledProviders: { ...systemEnabledProviders, google: false },
      }).google,
    ).toBe(false);
  });

  // BanglaCRM: enterprise SSO is not part of this build.
  it('never returns SSO providers', () => {
    expect(
      getAuthProvidersByWorkspace({
        workspace: mockWorkspace,
        systemEnabledProviders,
      }).sso,
    ).toEqual([]);
  });
});
