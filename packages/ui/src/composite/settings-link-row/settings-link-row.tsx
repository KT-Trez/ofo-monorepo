import { isNotNil } from 'es-toolkit';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Icon, IconGlyph } from '../../components/icon';
import type { SettingsLinkRowProps } from './types.ts';

const CHEVRON_SIZE = 20;

export const SettingsLinkRow = ({ description, label, onPress, value }: SettingsLinkRowProps) => {
  const { theme } = useUnistyles();

  return (
    <Pressable
      aria-label={[label, description, value].filter(isNotNil).join(', ')}
      onPress={onPress}
      role="button"
      style={state => [styles.row, state.pressed && styles.pressed]}
    >
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>

        {description !== undefined && (
          <Text numberOfLines={1} style={styles.description}>
            {description}
          </Text>
        )}
      </View>

      {value !== undefined && <Text style={styles.value}>{value}</Text>}

      <Icon color={theme.colors.textTertiary} name={IconGlyph.ChevronRight} size={CHEVRON_SIZE} />
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  description: {
    ...theme.typography.variants.numberTime,
    color: theme.colors.textSecondary,
  },
  label: {
    ...theme.typography.variants.body,
    color: theme.colors.textPrimary,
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
  text: {
    flex: 1,
    gap: theme.space['2xs'],
  },
  value: {
    ...theme.typography.variants.body,
    color: theme.colors.textSecondary,
  },
}));
