import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMediaServerClient } from './create-media-server-client.ts';

describe('createMediaServerClient', () => {
  const address = 'http://192.168.1.10:8080';
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>();

  const search = () => {
    return createMediaServerClient(address).GET('/v4/media/search', {
      params: { query: { q: 'nocny bieg' } },
    });
  };

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  it('should return the answer of the server', async () => {
    // given
    fetchMock.mockResolvedValueOnce(Response.json({ items: [], next_cursor: null }));

    // when
    const result = search();

    // then
    await expect(result).resolves.toMatchObject({ data: { items: [], next_cursor: null } });
  });

  it('should fail with the code sent by the server', async () => {
    // given
    fetchMock.mockResolvedValueOnce(
      Response.json(
        { code: 2021, status: 502, title: 'Blocked', type: 'about:blank' },
        { status: 502 },
      ),
    );

    // when
    const result = search();

    // then
    await expect(result).rejects.toMatchObject({ code: 2021 });
  });

  it('should fail as unreachable when the connection fails', async () => {
    // given
    fetchMock.mockRejectedValueOnce(new TypeError('Network request failed'));

    // when
    const result = search();

    // then
    await expect(result).rejects.toMatchObject({ code: 9004 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('should fail as unreachable when only its proxy answers', async () => {
    // given
    fetchMock.mockResolvedValueOnce(new Response('Bad gateway', { status: 502 }));

    // when
    const result = search();

    // then
    await expect(result).rejects.toMatchObject({ code: 9004 });
  });

  it.for<{ answer: Response; description: string }>([
    { answer: Response.json({ status: 'error' }, { status: 400 }), description: 'other JSON' },
    { answer: new Response('Not found', { status: 404 }), description: 'a page' },
  ])('should fail without a code when the error is $description', async ({ answer }) => {
    // given
    fetchMock.mockResolvedValueOnce(answer);

    // when
    const result = search();

    // then
    await expect(result).rejects.toMatchObject({ code: null });
  });
});
