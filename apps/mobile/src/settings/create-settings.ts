import { ThemePreference, type ThemePreferences } from '@ofo/ui/theme/types';
import type { Setting, SettingsStore } from './types.ts';

type ChoiceSettingOptions<TValue extends string> = {
  defaultValue: TValue;
  key: string;
  values: readonly TValue[];
};

export const createSettings = (store: SettingsStore) => {
  return {
    theme: createChoiceSetting<ThemePreferences>(store, {
      defaultValue: ThemePreference.System,
      key: 'themePreference',
      values: Object.values(ThemePreference),
    }),
  };
};

const createChoiceSetting = <TValue extends string>(
  store: SettingsStore,
  { defaultValue, key, values }: ChoiceSettingOptions<TValue>,
): Setting<TValue> => {
  return {
    read: () => {
      const saved = store.getItemSync(key);

      return values.find(value => value === saved) ?? defaultValue;
    },
    save: value => store.setItemSync(key, value),
  };
};
