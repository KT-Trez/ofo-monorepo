import type { TranslationOf } from '../types.ts';
import type { pl } from './pl.ts';

export const en: TranslationOf<typeof pl> = {
  actions: {
    addTracks: 'Add tracks',
    back: 'Back',
    cancel: 'Cancel',
    close: 'Close',
    createPlaylist: 'Create playlist',
    openPlaylist: 'Open playlist',
    retry: 'Retry',
    save: 'Save',
  },
  errors: {
    extractorOutdated: 'The server cannot handle YouTube. Update yt-dlp on it.',
    featureDisabled:
      'Search and downloads are off on this server. Turn on the “media” feature in its configuration.',
    rateLimited: 'Too many requests in a short time. Try again in a moment.',
    serverBusy: 'The server is busy. Try again in a moment.',
    unauthorized: 'This server requires authentication, which the app does not support yet.',
    unknown: 'Something went wrong. Try again.',
    unreachable: 'The server does not answer. Check its address and your home network connection.',
    upstreamBlocked:
      'YouTube blocks requests from the server. Wait a longer while before trying again.',
    upstreamUnreachable: 'The server cannot connect to YouTube. Check its internet access.',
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
  search: {
    clear: 'Clear',
    failed: 'Search failed',
    noResults: 'Nothing found',
    noResultsHint: 'Try other words.',
    placeholder: 'Search YouTube',
    results: 'Results from YouTube',
    searching: 'Searching…',
    serverNotSet: 'No server address',
    serverNotSetHint: 'Set the address of your home server to search for tracks.',
    setServer: 'Set address',
  },
  settings: {
    appearance: 'Appearance',
    audioFormat: 'Audio format',
    downloadAfterAdding: 'Download right after adding',
    downloadOnWifiOnly: 'Download only on Wi‑Fi',
    downloads: 'Downloads',
    general: 'General',
    language: 'App language',
    languageSystem: 'System',
    mediaServer: 'Home server',
    mediaServerAddress: 'Server address',
    mediaServerAddressInvalid: 'Enter an address, e.g. 192.168.1.20:8080',
    mediaServerDescription:
      'The server finds and downloads tracks. It works only on your home network.',
    mediaServerNotSet: 'Not set',
    mediaServerStatus: {
      authRequired:
        'Saved, but this server requires authentication, which the app does not support yet.',
      checking: 'Checking the server…',
      mediaDisabled:
        'Saved, but search and downloads are off on this server. Turn on the “media” feature in its configuration.',
      unreachable:
        'Saved, but the server does not answer. Check the address and your home network connection.',
      unrecognized: 'Saved, but there is no OFO server at this address.',
      working: 'Saved. The server works.',
    },
    server: 'Server',
    theme: 'Theme',
    themeDark: 'Dark',
    themeLight: 'Light',
    themeSystem: 'System',
  },
  track: {
    unknownArtist: 'Unknown artist',
  },
};
