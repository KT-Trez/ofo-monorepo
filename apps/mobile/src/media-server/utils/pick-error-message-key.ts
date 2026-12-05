import { ERROR_MESSAGE_KEY } from '../constants.ts';
import { MediaServerError } from '../media-server-error.ts';

export const pickErrorMessageKey = (error: Error) => {
  return error instanceof MediaServerError && isKnownCode(error.code)
    ? ERROR_MESSAGE_KEY[error.code]
    : 'errors.unknown';
};

const isKnownCode = (code: number | null): code is keyof typeof ERROR_MESSAGE_KEY => {
  return code !== null && code in ERROR_MESSAGE_KEY;
};
