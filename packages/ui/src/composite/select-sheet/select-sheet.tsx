import { Pressable, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { BottomSheet } from '../../components/bottom-sheet';
import { Icon, IconGlyph } from '../../components/icon';
import type { SelectSheetProps } from './types.ts';

const CHECK_SIZE = 22;

export const SelectSheet = <TValue extends string>({
  closeLabel,
  isOpen,
  onClose,
  onSelect,
  options,
  title,
  value,
}: SelectSheetProps<TValue>) => {
  const { theme } = useUnistyles();

  return (
    <BottomSheet closeLabel={closeLabel} isOpen={isOpen} onClose={onClose} title={title}>
      <View aria-label={title} role="radiogroup">
        {options.map(option => (
          <Pressable
            aria-checked={option.value === value}
            aria-label={option.label}
            key={option.value}
            onPress={() => onSelect(option.value)}
            role="radio"
            style={state => [styles.option, state.pressed && styles.pressed]}
          >
            <Text style={styles.label}>{option.label}</Text>

            {option.value === value && (
              <Icon color={theme.colors.accentText} name={IconGlyph.Check} size={CHECK_SIZE} />
            )}
          </Pressable>
        ))}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create(theme => ({
  label: {
    ...theme.typography.variants.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  option: {
    alignItems: 'center',
    borderRadius: theme.radius.default,
    flexDirection: 'row',
    gap: theme.space.md,
    minHeight: theme.size.touchTarget,
    paddingHorizontal: theme.space.sm,
  },
  pressed: {
    backgroundColor: theme.colors.surfaceHover,
  },
}));
