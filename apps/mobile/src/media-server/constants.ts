export const MEDIA_SERVER_CHECK_TIMEOUT_MS = 5000;

export const MediaServerStatus = {
  /** The server requires authentication, which the app does not support yet. */
  AuthRequired: 'authRequired',
  MediaDisabled: 'mediaDisabled',
  Unreachable: 'unreachable',
  /** Something answers at the address, but it is not an OFO server. */
  Unrecognized: 'unrecognized',
  Working: 'working',
} as const;
