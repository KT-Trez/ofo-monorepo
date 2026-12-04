import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import type { SettingsRowProps } from './types.ts';

export const SettingsRow = ({ children, label }: SettingsRowProps) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  label: {
    ...theme.typography.variants.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.space.md,
    minHeight: theme.size.settingsRow,
    paddingLeft: theme.space.lg,
    paddingRight: theme.space.md,
    paddingVertical: theme.space.sm,
  },
}));
