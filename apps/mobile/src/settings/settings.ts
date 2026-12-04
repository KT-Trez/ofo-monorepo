import { Storage } from 'expo-sqlite/kv-store';
import { createSettings } from './create-settings.ts';

export const settings = createSettings(Storage);
