import { applyThemePreference, configureTheme } from '@ofo/ui/theme/unistyles';
import { settings } from './settings/settings.ts';

configureTheme();
applyThemePreference(settings.theme.read());
