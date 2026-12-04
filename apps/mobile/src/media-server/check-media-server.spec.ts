import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkMediaServer } from './check-media-server.ts';
import { MediaServerStatus } from './constants.ts';

describe('checkMediaServer', () => {
  const address = 'http://192.168.1.10:8080';
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>();
  const { signal } = new AbortController();

  const serverInfo = {
    api_version: '4.0.0',
    auth: { mode: 'none' },
    features: { media: { enabled: true }, sync: { enabled: false } },
  };

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  it('should confirm a working server', async () => {
    // given
    fetchMock.mockResolvedValueOnce(Response.json(serverInfo));

    // when
    const result = checkMediaServer(address, signal);

    // then
    await expect(result).resolves.toBe(MediaServerStatus.Working);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.objectContaining({ url: 'http://192.168.1.10:8080/v4/server' }),
      undefined,
    );
  });

  it('should tell that the media feature is off', async () => {
    // given
    fetchMock.mockResolvedValueOnce(
      Response.json({
        ...serverInfo,
        features: { media: { enabled: false }, sync: { enabled: true } },
      }),
    );

    // when
    const result = checkMediaServer(address, signal);

    // then
    await expect(result).resolves.toBe(MediaServerStatus.MediaDisabled);
  });

  it.for(['token', 'oidc'])(
    'should tell that the server requires "%s" authentication',
    async mode => {
      // given
      fetchMock.mockResolvedValueOnce(Response.json({ ...serverInfo, auth: { mode } }));

      // when
      const result = checkMediaServer(address, signal);

      // then
      await expect(result).resolves.toBe(MediaServerStatus.AuthRequired);
    },
  );

  it.for<{ answer: Response; description: string }>([
    { answer: new Response('<html></html>'), description: 'a page' },
    { answer: Response.json({ status: 'ok' }), description: 'other JSON' },
    { answer: new Response('Not found', { status: 404 }), description: 'an error 404' },
  ])('should not recognize a server that answers with $description', async ({ answer }) => {
    // given
    fetchMock.mockResolvedValueOnce(answer);

    // when
    const result = checkMediaServer(address, signal);

    // then
    await expect(result).resolves.toBe(MediaServerStatus.Unrecognized);
  });

  it('should tell that the server is unreachable when the connection fails', async () => {
    // given
    fetchMock.mockRejectedValueOnce(new TypeError('Network request failed'));

    // when
    const result = checkMediaServer(address, signal);

    // then
    await expect(result).resolves.toBe(MediaServerStatus.Unreachable);
  });

  it('should tell that the server is unreachable when only its proxy answers', async () => {
    // given
    fetchMock.mockResolvedValueOnce(new Response('Bad gateway', { status: 502 }));

    // when
    const result = checkMediaServer(address, signal);

    // then
    await expect(result).resolves.toBe(MediaServerStatus.Unreachable);
  });
});
