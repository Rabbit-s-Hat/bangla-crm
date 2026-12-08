import { currentUserState } from '@/auth/states/currentUserState';
import { SettingsOptionCardContentButton } from '@/settings/components/SettingsOptions/SettingsOptionCardContentButton';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { SettingsPath } from 'twenty-shared/types';
import { IconArrowUp, IconLock } from 'twenty-ui/icon';
import { Button } from 'twenty-ui/primitives/input';
import { Card } from 'twenty-ui/primitives/surfaces';
import { useNavigateSettings } from '~/hooks/useNavigateSettings';

export const SettingsEnterpriseFeatureGateCard = ({
  title,
  description,
  buttonTitle,
}: {
  title: string;
  description: string;
  buttonTitle: string;
}) => {
  const currentUser = useAtomStateValue(currentUserState);
  const navigateSettings = useNavigateSettings();

  const canAccessAdminPanel = currentUser?.canAccessFullAdminPanel === true;
  const canDisplayUpgradeButton = canAccessAdminPanel;
  const upgradeSettingsPath = SettingsPath.AdminPanelOrganization;

  return (
    <Card.Root rounded>
      <SettingsOptionCardContentButton
        Icon={IconLock}
        title={title}
        description={description}
        Button={
          canDisplayUpgradeButton ? (
            <Button
              size="sm"
              startIcon={<IconArrowUp />}
              onClick={() => navigateSettings(upgradeSettingsPath)}
              variant="solid"
              color="accent"
            >
              {buttonTitle}
            </Button>
          ) : undefined
        }
      />
    </Card.Root>
  );
};
