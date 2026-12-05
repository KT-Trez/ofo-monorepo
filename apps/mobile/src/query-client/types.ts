export type RequestMeta = {
  /** Replaces the message of the error; `false` turns the toast off. */
  errorToast?: string | false;
};

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: RequestMeta;
    queryMeta: RequestMeta;
  }
}
