import { useState } from 'react';
import type { LanguagePreferences } from '@ofo/i18n';
import { applyLanguagePreference } from '../../../i18n.ts';
import { settings } from '../../../settings/settings.ts';

export const useLanguagePreference = () => {
  const [languagePreference, setLanguagePreference] = useState(settings.language.read);

  const changeLanguagePreference = (preference: LanguagePreferences) => {
    settings.language.save(preference);
    applyLanguagePreference(preference);
    setLanguagePreference(preference);
  };

  return {
    changeLanguagePreference,
    languagePreference,
  };
};
