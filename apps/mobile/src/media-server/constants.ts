/** The codes the app has a message for; the server's registry has more (ADR-0012). */
export const MediaServerErrorCode = {
  ExtractorOutdated: 2022,
  FeatureDisabled: 1003,
  RateLimited: 1005,
  ServerBusy: 2025,
  Unauthorized: 1001,
  /** Set by the app: the server did not answer. */
  Unreachable: 9004,
  UpstreamBlocked: 2021,
  UpstreamUnreachable: 2020,
} as const;

export const MediaServerStatus = {
  /** The server requires authentication, which the app does not support yet. */
  AuthRequired: 'authRequired',
  MediaDisabled: 'mediaDisabled',
  Unreachable: 'unreachable',
  /** Something answers at the address, but it is not an OFO server. */
  Unrecognized: 'unrecognized',
  Working: 'working',
} as const;

/** Translation keys of the messages. */
export const ERROR_MESSAGE_KEY = {
  [MediaServerErrorCode.ExtractorOutdated]: 'errors.extractorOutdated',
  [MediaServerErrorCode.FeatureDisabled]: 'errors.featureDisabled',
  [MediaServerErrorCode.RateLimited]: 'errors.rateLimited',
  [MediaServerErrorCode.ServerBusy]: 'errors.serverBusy',
  [MediaServerErrorCode.Unauthorized]: 'errors.unauthorized',
  [MediaServerErrorCode.Unreachable]: 'errors.unreachable',
  [MediaServerErrorCode.UpstreamBlocked]: 'errors.upstreamBlocked',
  [MediaServerErrorCode.UpstreamUnreachable]: 'errors.upstreamUnreachable',
} as const;

export const MEDIA_SERVER_CHECK_TIMEOUT_MS = 5000;

/** Longer than the server's own limit for a search (30 s), so that its answer arrives first. */
export const MEDIA_SERVER_SEARCH_TIMEOUT_MS = 35_000;
