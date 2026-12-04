import { useState } from 'react';
import type { ThemePreferences } from '@ofo/ui/theme/types';
import { applyThemePreference } from '@ofo/ui/theme/unistyles';
import { settings } from '../../../settings/settings.ts';

export const useThemePreference = () => {
  const [themePreference, setThemePreference] = useState(settings.theme.read);

  const changeThemePreference = (preference: ThemePreferences) => {
    settings.theme.save(preference);
    applyThemePreference(preference);
    setThemePreference(preference);
  };

  return {
    changeThemePreference,
    themePreference,
  };
};
