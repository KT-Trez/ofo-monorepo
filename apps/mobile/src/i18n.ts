import { changeLanguage, initI18n, type LanguagePreferences, pickLanguage } from '@ofo/i18n';
import { getLocales } from 'expo-localization';
import { settings } from './settings/settings.ts';

const DEVICE_LANGUAGES = getLocales()
  .map(locale => locale.languageCode)
  .filter(languageCode => languageCode !== null);

export const applyLanguagePreference = (preference: LanguagePreferences) => {
  changeLanguage(pickLanguage(preference, DEVICE_LANGUAGES));
};

initI18n(pickLanguage(settings.language.read(), DEVICE_LANGUAGES));
