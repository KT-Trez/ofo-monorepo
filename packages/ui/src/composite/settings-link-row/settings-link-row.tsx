import { Pressable, Text } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Icon, IconGlyph } from '../../components/icon';
import type { SettingsLinkRowProps } from './types.ts';

const CHEVRON_SIZE = 20;

export const SettingsLinkRow = ({ label, onPress, value }: SettingsLinkRowProps) => {
  const { theme } = useUnistyles();

  return (
    <Pressable
      aria-label={`${label}, ${value}`}
      onPress={onPress}
      role="button"
      style={state => [styles.row, state.pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Icon color={theme.colors.textTertiary} name={IconGlyph.ChevronRight} size={CHEVRON_SIZE} />
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  label: {
    ...theme.typography.variants.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  pressed: {
    backgroundColor: theme.colors.surfaceRaised,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.space.sm,
    minHeight: theme.size.settingsRow,
    paddingLeft: theme.space.lg,
    paddingRight: theme.space.md,
    paddingVertical: theme.space.sm,
  },
  value: {
    ...theme.typography.variants.body,
    color: theme.colors.textSecondary,
  },
}));
