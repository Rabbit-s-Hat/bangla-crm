import { FeatureFlagKey } from '~/generated-admin/graphql';

// Record sharing was removed from BanglaCRM (Enterprise-licensed upstream), so these flags would do nothing.
export const BANGLA_CRM_HIDDEN_FEATURE_FLAGS: string[] = [
  FeatureFlagKey.IS_RECORD_LEVEL_SHARING_ENABLED,
  FeatureFlagKey.IS_AI_CHAT_SHARING_DROPDOWN_ENABLED,
];
