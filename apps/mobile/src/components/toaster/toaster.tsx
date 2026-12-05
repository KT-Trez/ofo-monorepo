import { useSyncExternalStore } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Toast } from '@ofo/ui/components/toast';
import { toastStore } from './toast-store.ts';

export const Toaster = () => {
  const entry = useSyncExternalStore(toastStore.subscribe, toastStore.read);

  if (entry === null) {
    return null;
  }

  return (
    <View pointerEvents="box-none" style={styles.toaster}>
      <Toast key={entry.id} {...entry.toast} />
    </View>
  );
};

const styles = StyleSheet.create((theme, rt) => ({
  toaster: {
    // above the mini player, which has a margin on both sides
    bottom: rt.insets.bottom + theme.size.bottomNav + theme.size.miniPlayer + theme.space.sm * 2,
    left: theme.space.sm,
    position: 'absolute',
    right: theme.space.sm,
  },
}));
