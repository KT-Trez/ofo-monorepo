import { beforeEach, describe, expect, it } from 'vitest';
import { AudioFormat, type AudioFormats } from '@ofo/database/schema/track-local.constants';
import { LanguagePreference, type LanguagePreferences } from '@ofo/i18n';
import { ThemePreference, type ThemePreferences } from '@ofo/ui/theme/types';
import { createSettings } from './create-settings.ts';
import type { SettingsStore } from './types.ts';

describe('createSettings', () => {
  const items = new Map<string, string>();
  const store: SettingsStore = {
    getItemSync: key => items.get(key) ?? null,
    setItemSync: (key, value) => items.set(key, value),
  };

  beforeEach(() => {
    items.clear();
  });

  describe('audioFormat', () => {
    it('should be Opus when nothing is saved', () => {
      // when
      const result = createSettings(store).audioFormat.read();

      // then
      expect(result).toBe(AudioFormat.Opus);
    });

    it('should be Opus when the saved value is invalid', () => {
      // given
      items.set('audioFormat', 'mp3');

      // when
      const result = createSettings(store).audioFormat.read();

      // then
      expect(result).toBe(AudioFormat.Opus);
    });

    it.for<AudioFormats>([AudioFormat.M4a, AudioFormat.Opus])(
      'should read back the saved %s format after a restart',
      format => {
        // given
        createSettings(store).audioFormat.save(format);

        // when
        const result = createSettings(store).audioFormat.read();

        // then
        expect(result).toBe(format);
      },
    );
  });

  describe('downloadAfterAdding', () => {
    it('should be on when nothing is saved', () => {
      // when
      const result = createSettings(store).downloadAfterAdding.read();

      // then
      expect(result).toBe(true);
    });

    it('should be on when the saved value is invalid', () => {
      // given
      items.set('downloadAfterAdding', 'yes');

      // when
      const result = createSettings(store).downloadAfterAdding.read();

      // then
      expect(result).toBe(true);
    });

    it.for([true, false])('should read back the saved value %s after a restart', value => {
      // given
      createSettings(store).downloadAfterAdding.save(value);

      // when
      const result = createSettings(store).downloadAfterAdding.read();

      // then
      expect(result).toBe(value);
    });
  });

  describe('downloadOnWifiOnly', () => {
    it('should be on when nothing is saved', () => {
      // when
      const result = createSettings(store).downloadOnWifiOnly.read();

      // then
      expect(result).toBe(true);
    });

    it('should be on when the saved value is invalid', () => {
      // given
      items.set('downloadOnWifiOnly', 'yes');

      // when
      const result = createSettings(store).downloadOnWifiOnly.read();

      // then
      expect(result).toBe(true);
    });

    it.for([true, false])('should read back the saved value %s after a restart', value => {
      // given
      createSettings(store).downloadOnWifiOnly.save(value);

      // when
      const result = createSettings(store).downloadOnWifiOnly.read();

      // then
      expect(result).toBe(value);
    });
  });

  describe('language', () => {
    it('should be the system language when nothing is saved', () => {
      // when
      const result = createSettings(store).language.read();

      // then
      expect(result).toBe(LanguagePreference.System);
    });

    it('should be the system language when the saved value is invalid', () => {
      // given
      items.set('languagePreference', 'de');

      // when
      const result = createSettings(store).language.read();

      // then
      expect(result).toBe(LanguagePreference.System);
    });

    it('should read the value saved by older versions of the app', () => {
      // given
      items.set('languagePreference', 'pl');

      // when
      const result = createSettings(store).language.read();

      // then
      expect(result).toBe(LanguagePreference.Pl);
    });

    it.for<LanguagePreferences>([
      LanguagePreference.En,
      LanguagePreference.Pl,
      LanguagePreference.System,
    ])('should read back the saved %s language after a restart', preference => {
      // given
      createSettings(store).language.save(preference);

      // when
      const result = createSettings(store).language.read();

      // then
      expect(result).toBe(preference);
    });
  });

  describe('mediaServerAddress', () => {
    const address = 'http://192.168.1.10:8080';

    it('should be empty when nothing is saved', () => {
      // when
      const result = createSettings(store).mediaServerAddress.read();

      // then
      expect(result).toBeNull();
    });

    it('should be empty when the saved value is not an address', () => {
      // given
      items.set('mediaServerAddress', 'serwer domowy');

      // when
      const result = createSettings(store).mediaServerAddress.read();

      // then
      expect(result).toBeNull();
    });

    it('should read back the saved address after a restart', () => {
      // given
      createSettings(store).mediaServerAddress.save(address);

      // when
      const result = createSettings(store).mediaServerAddress.read();

      // then
      expect(result).toBe(address);
    });
  });

  describe('theme', () => {
    it('should be the system theme when nothing is saved', () => {
      // when
      const result = createSettings(store).theme.read();

      // then
      expect(result).toBe(ThemePreference.System);
    });

    it('should be the system theme when the saved value is invalid', () => {
      // given
      items.set('themePreference', 'sepia');

      // when
      const result = createSettings(store).theme.read();

      // then
      expect(result).toBe(ThemePreference.System);
    });

    it.for<ThemePreferences>([ThemePreference.Dark, ThemePreference.Light, ThemePreference.System])(
      'should read back the saved %s theme after a restart',
      preference => {
        // given
        createSettings(store).theme.save(preference);

        // when
        const result = createSettings(store).theme.read();

        // then
        expect(result).toBe(preference);
      },
    );
  });
});
