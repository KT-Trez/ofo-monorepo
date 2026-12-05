import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { t } from '@ofo/i18n';
import { IconGlyph } from '@ofo/ui/components/icon';
import { toastStore } from '../components/toaster/toast-store.ts';
import { pickErrorMessageKey } from '../media-server/utils/pick-error-message-key.ts';
import { CACHE_TIME_MS } from './constants.ts';
import type { RequestMeta } from './types.ts';

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      // the server is on the home network, which can work without the internet
      networkMode: 'always',
      retry: false,
    },
    queries: {
      gcTime: CACHE_TIME_MS,
      networkMode: 'always',
      refetchOnMount: false,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      retry: false,
      retryOnMount: false,
      staleTime: CACHE_TIME_MS,
    },
  },
  mutationCache: new MutationCache({
    onError: (error, _variables, _result, mutation) => showErrorToast(error, mutation.meta),
  }),
  queryCache: new QueryCache({
    onError: (error, query) => showErrorToast(error, query.meta),
  }),
});

const showErrorToast = (error: Error, meta?: RequestMeta) => {
  if (meta?.errorToast !== false) {
    toastStore.show({
      icon: IconGlyph.Error,
      message: meta?.errorToast ?? t(pickErrorMessageKey(error)),
    });
  }
};
