import { openDatabaseSync } from 'expo-sqlite';
import { createDatabaseClient } from '@ofo/database/expo';
import { PlaylistRepository } from '@ofo/database/repositories/playlist.repository';

const database = openDatabaseSync('ofo.db', { enableChangeListener: true });
export const databaseClient = createDatabaseClient(database);

export const playlistRepository = new PlaylistRepository(databaseClient);
