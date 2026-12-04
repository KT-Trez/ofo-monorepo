import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import type { SettingsSectionProps } from './types.ts';

export const SettingsSection = ({ children, title }: SettingsSectionProps) => {
  return (
    <View style={styles.section}>
      <Text role="heading" style={styles.title}>
        {title}
      </Text>
      <View style={styles.rows}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  rows: {
    backgroundColor: theme.colors.surfaceBase,
    borderRadius: theme.radius.default,
    overflow: 'hidden',
  },
  section: {
    gap: theme.space.sm,
  },
  title: {
    ...theme.typography.variants.label,
    color: theme.colors.textTertiary,
  },
}));
