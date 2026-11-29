import { NavigationButton } from '@/ui/input/components/NavigationButton';
import { Section, useToast } from 'twenty-ui/components';

import { useMutation, useQuery } from '@apollo/client/react';
import { t } from '@lingui/core/macro';
import { AI_MODEL_TIERS, type AiModelTier } from 'twenty-shared/ai';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath, isDefined } from 'twenty-shared/utils';
import { IconMessage } from 'twenty-ui/icon';
import { Card } from 'twenty-ui/primitives/surfaces';

import { getAiModelTierLabel } from '@/ai/utils/getAiModelTierLabel';
import { useClientConfig } from '@/client-config/hooks/useClientConfig';
import { SET_ADMIN_DEFAULT_AI_MODEL } from '@/settings/admin-panel/ai/graphql/mutations/setAdminDefaultAiModel';
import { GET_ADMIN_AI_MODELS } from '@/settings/admin-panel/ai/graphql/queries/getAdminAiModels';
import { useApolloAdminClient } from '@/settings/admin-panel/apollo/hooks/useApolloAdminClient';
import { AiModelPinSelect } from '@/settings/ai/components/AiModelPinSelect';
import { SettingsOptionCardContentSelect } from '@/settings/components/SettingsOptions/SettingsOptionCardContentSelect';
import { StyledSettingsSelectGroup } from '@/settings/components/SettingsOptions/StyledSettingsSelectGroup';
import { SettingsSectionSkeletonLoader } from '@/settings/components/SettingsSectionSkeletonLoader';
import { GenericDropdownContentWidth } from '@/ui/layout/dropdown/constants/GenericDropdownContentWidth';
import {
  type AdminAiModelConfig,
  type AdminAiModelTierDefault,
  AiModelTier as GraphqlAiModelTier,
} from '~/generated-admin/graphql';

// BanglaCRM: the provider management screens and cross-workspace usage analytics were Enterprise-licensed in
// Twenty and are not part of this build. Built-in providers (OpenAI, Anthropic, Google, Mistral, xAI, OpenRouter)
// are switched on by setting their API key under Config Variables.
export const SettingsAdminAI = () => {
  const apolloAdminClient = useApolloAdminClient();
  const { enqueueToast } = useToast();
  const { refetch: refetchClientConfig } = useClientConfig();

  const { data, loading: isLoadingModels } = useQuery<{
    getAdminAiModels: {
      defaultModelByTier: AdminAiModelTierDefault[];
      models: AdminAiModelConfig[];
    };
  }>(GET_ADMIN_AI_MODELS, { client: apolloAdminClient });

  const [setDefaultModel] = useMutation(SET_ADMIN_DEFAULT_AI_MODEL, {
    client: apolloAdminClient,
  });

  if (isLoadingModels) {
    return <SettingsSectionSkeletonLoader />;
  }

  const models = data?.getAdminAiModels?.models ?? [];
  const defaultModelByTier = data?.getAdminAiModels?.defaultModelByTier ?? [];

  // Tier defaults answer chats and agent runs, so the server refuses evaluation models here.
  const enabledModels = models.filter(
    (model) =>
      model.kind === 'language' &&
      model.isAvailable &&
      model.isAdminEnabled &&
      !model.isDeprecated,
  );

  const handleDefaultModelChange = async (
    tier: AiModelTier,
    modelId: string,
  ) => {
    try {
      await setDefaultModel({
        variables: { tier: GraphqlAiModelTier[tier], modelId },
        refetchQueries: [{ query: GET_ADMIN_AI_MODELS }],
      });
      await refetchClientConfig();
    } catch {
      enqueueToast({
        variant: 'error',
        children: t`Failed to update default model`,
      });
    }
  };

  return (
    <>
      {enabledModels.length > 0 && (
        <Section.Root>
          <Section.Header
            title={t`Default Models`}
            description={t`The model behind each mode for every workspace. Workspaces can pin their own.`}
          />

          <Card.Root rounded>
            <StyledSettingsSelectGroup controlWidth={260}>
              {AI_MODEL_TIERS.map((tier, index) => (
                <SettingsOptionCardContentSelect
                  key={tier}
                  title={getAiModelTierLabel(tier)}
                  divider={index < AI_MODEL_TIERS.length - 1}
                >
                  <AiModelPinSelect
                    dropdownId={`admin-default-model-select-${tier}`}
                    modelId={
                      defaultModelByTier.find(
                        (defaultModel) => defaultModel.tier === tier,
                      )?.modelId ?? null
                    }
                    onChange={(modelId) => {
                      if (isDefined(modelId)) {
                        void handleDefaultModelChange(tier, modelId);
                      }
                    }}
                    aiModels={enabledModels}
                    selectSizeVariant="small"
                    dropdownWidth={GenericDropdownContentWidth.ExtraLarge}
                  />
                </SettingsOptionCardContentSelect>
              ))}
            </StyledSettingsSelectGroup>
          </Card.Root>
        </Section.Root>
      )}

      <Section.Root>
        <Section.Header
          title={t`Chats`}
          description={t`Browse AI chat threads across all workspaces, including onboarding chats`}
        />
        <NavigationButton
          to={getSettingsPath(SettingsPath.AdminPanelChats)}
          startIcon={<IconMessage />}
          size="sm"
          variant="outline"
        >{t`View all chats`}</NavigationButton>
      </Section.Root>
    </>
  );
};
