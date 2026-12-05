import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export const SettingsDivider = () => {
  return <View style={styles.divider} />;
};

const styles = StyleSheet.create(theme => ({
  divider: {
    backgroundColor: theme.colors.border,
    height: 1,
  },
}));
