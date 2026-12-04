import type { TranslationOf } from '../types.ts';
import type { pl } from './pl.ts';

export const en: TranslationOf<typeof pl> = {
  actions: {
    addTracks: 'Add tracks',
    back: 'Back',
    close: 'Close',
    createPlaylist: 'Create playlist',
    openPlaylist: 'Open playlist',
  },
  library: {
    emptyPlaylists: "You don't have any playlists yet.",
    newPlaylist: 'New playlist',
    playlists: 'Playlists',
    trackCount_one: 'track',
    trackCount_other: 'tracks',
    tracks: 'Tracks',
    view: 'Library view',
  },
  miniPlayer: 'MiniPlayer',
  placeholders: {
    trackList: 'The track list will appear here.',
  },
  screens: {
    addTracks: 'Add tracks',
    home: 'Home',
    library: 'Library',
    player: 'Player',
    playlist: 'Playlist',
    search: 'Search',
    settings: 'Settings',
  },
  settings: {
    appearance: 'Appearance',
    general: 'General',
    language: 'App language',
    languageSystem: 'System',
    theme: 'Theme',
    themeDark: 'Dark',
    themeLight: 'Light',
    themeSystem: 'System',
  },
};
