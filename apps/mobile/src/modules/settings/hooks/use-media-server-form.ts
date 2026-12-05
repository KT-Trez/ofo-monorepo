import { useState } from 'react';
import { parseServerAddress } from '../../../media-server/utils/parse-server-address.ts';
import { settings } from '../../../settings/settings.ts';
import { MEDIA_SERVER_CHECKING } from '../constants.ts';
import { useMediaServerCheckQuery } from './use-media-server-check-query.ts';

export const useMediaServerForm = () => {
  const [address, setAddress] = useState(settings.mediaServerAddress.read);
  const [checkedAddress, setCheckedAddress] = useState<string | null>(null);
  const { data: status, isFetching, refetch } = useMediaServerCheckQuery(checkedAddress);
  const [draft, setDraft] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);

  const check = isFetching ? MEDIA_SERVER_CHECKING : status;

  const changeDraft = (text: string) => {
    setCheckedAddress(null);
    setDraft(text);
    setIsInvalid(false);
  };

  const reset = () => changeDraft(address ?? '');

  const save = () => {
    const parsed = parseServerAddress(draft);

    if (parsed === null) {
      setIsInvalid(true);
      return;
    }

    setAddress(parsed);
    setCheckedAddress(parsed);
    setDraft(parsed);
    settings.mediaServerAddress.save(parsed);

    // the same address does not start a new check by itself
    if (parsed === checkedAddress) {
      void refetch();
    }
  };

  return {
    address,
    changeDraft,
    check,
    draft,
    isInvalid,
    reset,
    save,
  };
};
