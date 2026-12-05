import { AudioFormat, type AudioFormats } from '@ofo/database/schema/track-local.constants';
import { LanguagePreference, type LanguagePreferences } from '@ofo/i18n';
import { ThemePreference, type ThemePreferences } from '@ofo/ui/theme/types';
import { parseServerAddress } from '../media-server/utils/parse-server-address.ts';
import type { Setting, SettingsStore } from './types.ts';

type ChoiceSettingOptions<TValue extends string> = {
  defaultValue: TValue;
  key: string;
  values: readonly TValue[];
};

type ToggleSettingOptions = {
  defaultValue: boolean;
  key: string;
};

export const createSettings = (store: SettingsStore) => {
  return {
    audioFormat: createChoiceSetting<AudioFormats>(store, {
      defaultValue: AudioFormat.Opus,
      key: 'audioFormat',
      values: Object.values(AudioFormat),
    }),
    downloadAfterAdding: createToggleSetting(store, {
      defaultValue: true,
      key: 'downloadAfterAdding',
    }),
    downloadOnWifiOnly: createToggleSetting(store, {
      defaultValue: true,
      key: 'downloadOnWifiOnly',
    }),
    language: createChoiceSetting<LanguagePreferences>(store, {
      defaultValue: LanguagePreference.System,
      key: 'languagePreference',
      values: Object.values(LanguagePreference),
    }),
    mediaServerAddress: createAddressSetting(store, 'mediaServerAddress'),
    theme: createChoiceSetting<ThemePreferences>(store, {
      defaultValue: ThemePreference.System,
      key: 'themePreference',
      values: Object.values(ThemePreference),
    }),
  };
};

const createAddressSetting = (store: SettingsStore, key: string): Setting<string | null> => {
  return {
    read: () => parseServerAddress(store.getItemSync(key) ?? ''),
    save: value => store.setItemSync(key, value),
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

const createToggleSetting = (
  store: SettingsStore,
  { defaultValue, key }: ToggleSettingOptions,
): Setting<boolean> => {
  return {
    read: () => {
      const saved = store.getItemSync(key);

      return saved === 'true' || (saved !== 'false' && defaultValue);
    },
    save: value => store.setItemSync(key, String(value)),
  };
};
