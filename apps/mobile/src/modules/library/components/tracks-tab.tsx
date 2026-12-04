import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';

export const TracksTab = () => {
  const { t } = useTranslation();

  return <Text style={styles.message}>{t('placeholders.trackList')}</Text>;
};

const styles = StyleSheet.create(theme => ({
  message: {
    ...theme.typography.variants.bodySm,
    color: theme.colors.textSecondary,
    paddingHorizontal: theme.space.screenInset,
  },
}));
