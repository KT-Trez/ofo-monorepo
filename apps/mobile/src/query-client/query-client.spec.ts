import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { initI18n, Language } from '@ofo/i18n';
import { toastStore } from '../components/toaster/toast-store.ts';
import { MediaServerError } from '../media-server/media-server-error.ts';
import { queryClient } from './query-client.ts';

// the component needs React Native, which does not run here
vi.mock(import('@ofo/ui/components/icon'), () => ({ IconGlyph: { Error: 'error' } }) as never);

describe('queryClient', () => {
  const error = new MediaServerError(2025);
  const request = vi.fn<() => Promise<string>>();
  const showToast = vi.spyOn(toastStore, 'show');

  afterEach(() => {
    queryClient.clear();
  });

  beforeAll(() => {
    initI18n(Language.En);
  });

  it('should show the message of a failed query and not repeat it', async () => {
    // given
    request.mockRejectedValueOnce(error);

    // when
    const result = queryClient.query({ queryFn: request, queryKey: ['a'] });

    // then
    await expect(result).rejects.toBe(error);
    expect(request).toHaveBeenCalledTimes(1);
    expect(showToast).toHaveBeenCalledExactlyOnceWith({
      icon: 'error',
      message: 'The server is busy. Try again in a moment.',
    });
  });

  it('should show the message of a failed mutation and not repeat it', async () => {
    // given
    request.mockRejectedValueOnce(error);

    // when
    const result = queryClient
      .getMutationCache()
      .build(queryClient, { mutationFn: request })
      .execute(undefined);

    // then
    await expect(result).rejects.toBe(error);
    expect(request).toHaveBeenCalledTimes(1);
    expect(showToast).toHaveBeenCalledExactlyOnceWith({
      icon: 'error',
      message: 'The server is busy. Try again in a moment.',
    });
  });

  it('should show the message set by the query', async () => {
    // given
    request.mockRejectedValueOnce(error);

    // when
    const result = queryClient.query({
      meta: { errorToast: 'Adding failed.' },
      queryFn: request,
      queryKey: ['a'],
    });

    // then
    await expect(result).rejects.toBe(error);
    expect(showToast).toHaveBeenCalledExactlyOnceWith({ icon: 'error', message: 'Adding failed.' });
  });

  it('should show nothing when the query turned the message off', async () => {
    // given
    request.mockRejectedValueOnce(error);

    // when
    const result = queryClient.query({
      meta: { errorToast: false },
      queryFn: request,
      queryKey: ['a'],
    });

    // then
    await expect(result).rejects.toBe(error);
    expect(showToast).not.toHaveBeenCalled();
  });
});
