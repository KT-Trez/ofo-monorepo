import { useRef, useState } from 'react';
import { checkMediaServer } from '../../../media-server/check-media-server.ts';
import { parseServerAddress } from '../../../media-server/parse-server-address.ts';
import { settings } from '../../../settings/settings.ts';
import { MEDIA_SERVER_CHECKING } from '../constants.ts';
import type { MediaServerCheck } from '../types.ts';

export const useMediaServerForm = () => {
  const checkController = useRef<AbortController>(null);
  const [address, setAddress] = useState(settings.mediaServerAddress.read);
  const [check, setCheck] = useState<MediaServerCheck | null>(null);
  const [draft, setDraft] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);

  const changeDraft = (text: string) => {
    checkController.current?.abort();
    setCheck(null);
    setDraft(text);
    setIsInvalid(false);
  };

  const reset = () => changeDraft(address ?? '');

  const save = async () => {
    const parsed = parseServerAddress(draft);

    if (parsed === null) {
      setIsInvalid(true);
      return;
    }

    changeDraft(parsed);
    setAddress(parsed);
    settings.mediaServerAddress.save(parsed);

    const controller = new AbortController();
    checkController.current = controller;
    setCheck(MEDIA_SERVER_CHECKING);

    const status = await checkMediaServer(parsed, controller.signal);

    if (!controller.signal.aborted) {
      setCheck(status);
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
