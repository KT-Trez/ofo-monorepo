import { useTranslation } from '@ofo/i18n';
import { IconGlyph } from '@ofo/ui/components/icon';
import { Tabs, TabsSize } from '@ofo/ui/components/tabs';
import { SettingsRow } from '@ofo/ui/composite/settings-row';
import { ThemePreference } from '@ofo/ui/theme/types';
import { useThemePreference } from '../hooks/use-theme-preference.ts';

export const ThemeRow = () => {
  const { changeThemePreference, themePreference } = useThemePreference();
  const { t } = useTranslation();

  return (
    <SettingsRow label={t('settings.theme')}>
      <Tabs
        accessibilityLabel={t('settings.theme')}
        isIconOnly
        onChange={changeThemePreference}
        options={[
          {
            icon: IconGlyph.BrightnessAuto,
            label: t('settings.themeSystem'),
            value: ThemePreference.System,
          },
          {
            icon: IconGlyph.DarkMode,
            label: t('settings.themeDark'),
            value: ThemePreference.Dark,
          },
          {
            icon: IconGlyph.LightMode,
            label: t('settings.themeLight'),
            value: ThemePreference.Light,
          },
        ]}
        size={TabsSize.Sm}
        value={themePreference}
      />
    </SettingsRow>
  );
};
