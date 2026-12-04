import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { SettingsSection } from '@ofo/ui/composite/settings-section';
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
