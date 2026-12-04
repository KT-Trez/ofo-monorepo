import type { ValueOf } from 'type-fest';
import type { MediaServerStatus } from './constants.ts';

export type MediaServerStatuses = ValueOf<typeof MediaServerStatus>;
