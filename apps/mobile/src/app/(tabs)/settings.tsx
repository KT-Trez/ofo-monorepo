import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { SettingsDivider } from '@ofo/ui/composite/settings-divider';
import { SettingsSection } from '@ofo/ui/composite/settings-section';
import { AudioFormatRow } from '../../modules/settings/components/audio-format-row.tsx';
import { DownloadAfterAddingRow } from '../../modules/settings/components/download-after-adding-row.tsx';
import { DownloadOnWifiOnlyRow } from '../../modules/settings/components/download-on-wifi-only-row.tsx';
import { LanguageRow } from '../../modules/settings/components/language-row.tsx';
import { MediaServerRow } from '../../modules/settings/components/media-server-row.tsx';
import { ThemeRow } from '../../modules/settings/components/theme-row.tsx';

export default () => {
  const { t } = useTranslation();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <SettingsSection title={t('settings.appearance')}>
          <ThemeRow />
        </SettingsSection>

        <SettingsSection title={t('settings.general')}>
          <LanguageRow />
        </SettingsSection>

        <SettingsSection title={t('settings.downloads')}>
          <DownloadAfterAddingRow />
          <SettingsDivider />
          <DownloadOnWifiOnlyRow />
          <SettingsDivider />
          <AudioFormatRow />
        </SettingsSection>

        <SettingsSection title={t('settings.server')}>
          <MediaServerRow />
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create(theme => ({
  content: {
    gap: theme.space['2xl'],
    paddingBottom: theme.space.lg,
    paddingHorizontal: theme.space.screenInset,
    paddingTop: theme.space.sm,
  },
  screen: {
    flex: 1,
  },
}));
