import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { Icon, IconGlyph, type IconName } from '@ofo/ui/components/icon';
import type { ThemeColors } from '@ofo/ui/theme/types';
import type { MediaServerCheck } from '../types.ts';

const ICON_SIZE = 20;

const APPEARANCE: Readonly<Record<MediaServerCheck, { color: ThemeColors; icon: IconName }>> = {
  authRequired: { color: 'danger', icon: IconGlyph.Error },
  checking: { color: 'textSecondary', icon: IconGlyph.Schedule },
  mediaDisabled: { color: 'danger', icon: IconGlyph.Error },
  unreachable: { color: 'danger', icon: IconGlyph.CloudOff },
  unrecognized: { color: 'danger', icon: IconGlyph.Error },
  working: { color: 'success', icon: IconGlyph.CheckCircle },
};

type MediaServerCheckMessageProps = {
  check: MediaServerCheck;
};

export const MediaServerCheckMessage = ({ check }: MediaServerCheckMessageProps) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();

  const { color, icon } = APPEARANCE[check];

  return (
    <View aria-live="polite" style={styles.message}>
      <Icon color={theme.colors[color]} name={icon} size={ICON_SIZE} />
      <Text style={styles.text}>{t(`settings.mediaServerStatus.${check}`)}</Text>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  message: {
    flexDirection: 'row',
    gap: theme.space.sm,
  },
  text: {
    ...theme.typography.variants.bodySm,
    color: theme.colors.textPrimary,
    flex: 1,
  },
}));
