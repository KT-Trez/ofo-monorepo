import { useState } from 'react';
import {
  LANGUAGE_NAME,
  LanguagePreference,
  type LanguagePreferences,
  useTranslation,
} from '@ofo/i18n';
import { SelectSheet } from '@ofo/ui/composite/select-sheet';
import { SettingsLinkRow } from '@ofo/ui/composite/settings-link-row';
import { useLanguagePreference } from '../hooks/use-language-preference.ts';

export const LanguageRow = () => {
  const { changeLanguagePreference, languagePreference } = useLanguagePreference();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { t } = useTranslation();

  const labels: Record<LanguagePreferences, string> = {
    ...LANGUAGE_NAME,
    system: t('settings.languageSystem'),
  };

  const closeSheet = () => setIsSheetOpen(false);

  const selectLanguage = (preference: LanguagePreferences) => {
    changeLanguagePreference(preference);
    closeSheet();
  };

  return (
    <>
      <SettingsLinkRow
        label={t('settings.language')}
        onPress={() => setIsSheetOpen(true)}
        value={labels[languagePreference]}
      />

      <SelectSheet
        closeLabel={t('actions.close')}
        isOpen={isSheetOpen}
        onClose={closeSheet}
        onSelect={selectLanguage}
        options={[
          { label: labels.system, value: LanguagePreference.System },
          { label: labels.pl, value: LanguagePreference.Pl },
          { label: labels.en, value: LanguagePreference.En },
        ]}
        title={t('settings.language')}
        value={languagePreference}
      />
    </>
  );
};
