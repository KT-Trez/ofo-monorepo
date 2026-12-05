export class MediaServerError extends Error {
  override readonly name = 'MediaServerError';

  /** `null` when something answered, but not with an error of an OFO server. */
  readonly code: number | null;

  constructor(code: number | null, options?: ErrorOptions) {
    super(`Media server error (${code ?? 'unknown'})`, options);
    this.code = code;
  }
}
