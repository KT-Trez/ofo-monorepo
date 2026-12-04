import type { ValueOf } from 'type-fest';
import type { playlistRepository } from '../../database.ts';
import type { LibraryTab } from './constants.ts';

export type LibraryPlaylist = Awaited<ReturnType<typeof playlistRepository.selectAll>>[number];

export type LibraryTabs = ValueOf<typeof LibraryTab>;
