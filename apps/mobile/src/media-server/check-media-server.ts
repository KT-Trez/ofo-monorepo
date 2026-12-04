import { createApiClient } from '@ofo/server-client';
import { MEDIA_SERVER_CHECK_TIMEOUT_MS, MediaServerStatus } from './constants.ts';
import type { MediaServerStatuses } from './types.ts';

export const checkMediaServer = async (
  address: string,
  signal: AbortSignal,
): Promise<MediaServerStatuses> => {
  try {
    const { data, response } = await createApiClient(address).GET('/v4/server', {
      signal: AbortSignal.any([signal, AbortSignal.timeout(MEDIA_SERVER_CHECK_TIMEOUT_MS)]),
    });

    // a reverse proxy answers for a server that is down
    if (response.status >= 500) {
      return MediaServerStatus.Unreachable;
    }

    // anything can answer at the address, so the types do not guarantee the shape
    const authMode = data?.auth?.mode;
    const isMediaEnabled = data?.features?.media?.enabled;

    if (authMode === undefined || isMediaEnabled === undefined) {
      return MediaServerStatus.Unrecognized;
    }

    if (!isMediaEnabled) {
      return MediaServerStatus.MediaDisabled;
    }

    return authMode === 'none' ? MediaServerStatus.Working : MediaServerStatus.AuthRequired;
  } catch (error) {
    // the answer is not JSON, e.g. the page of a router
    return error instanceof SyntaxError
      ? MediaServerStatus.Unrecognized
      : MediaServerStatus.Unreachable;
  }
};
