import { beforeEach, describe, expect, it } from 'vitest';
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
