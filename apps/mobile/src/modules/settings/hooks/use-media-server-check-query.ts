import { skipToken, useQuery } from '@tanstack/react-query';
import { checkMediaServer } from '../../../media-server/check-media-server.ts';

export const useMediaServerCheckQuery = (address: string | null) => {
  return useQuery({
    // the server could have changed since the last check
    gcTime: 0,
    queryFn: address === null ? skipToken : ({ signal }) => checkMediaServer(address, signal),
    queryKey: ['check-media-server', address],
    staleTime: 0,
  });
};
