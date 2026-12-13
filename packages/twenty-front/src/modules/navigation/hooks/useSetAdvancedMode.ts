import { isAdvancedModeEnabledState } from '@/ui/navigation/navigation-drawer/states/isAdvancedModeEnabledState';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';

export const useSetAdvancedMode = () => {
  const setIsAdvancedModeEnabled = useSetAtomState(isAdvancedModeEnabledState);

  const setAdvancedMode = (isEnabled: boolean) => {
    setIsAdvancedModeEnabled(isEnabled);
  };

  return { setAdvancedMode };
};
