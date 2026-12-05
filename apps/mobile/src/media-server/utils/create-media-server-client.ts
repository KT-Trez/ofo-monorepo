import { createApiClient } from '@ofo/server-client';
import { MediaServerErrorCode } from '../constants.ts';
import { MediaServerError } from '../media-server-error.ts';

/** Throws a `MediaServerError` when a request fails, which is what TanStack Query expects. */
export const createMediaServerClient = (address: string) => {
  const client = createApiClient(address);

  client.use({
    onError: ({ error }) => {
      return new MediaServerError(MediaServerErrorCode.Unreachable, { cause: error });
    },
    onResponse: async ({ response }) => {
      if (!response.ok) {
        throw new MediaServerError(await readErrorCode(response));
      }
    },
  });

  return client;
};

const readErrorCode = async (response: Response): Promise<number | null> => {
  const problem = await response.json().catch(() => null);

  if (typeof problem?.code === 'number') {
    return problem.code;
  }

  // a reverse proxy answers for a server that is down
  return response.status >= 500 ? MediaServerErrorCode.Unreachable : null;
};
