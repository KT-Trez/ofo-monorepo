import type { MediaServerStatuses } from '../../media-server/types.ts';
import type { MEDIA_SERVER_CHECKING } from './constants.ts';

export type MediaServerCheck = MediaServerStatuses | typeof MEDIA_SERVER_CHECKING;
