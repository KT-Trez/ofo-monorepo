# Audio is prepared and sent in a single HTTP request

`GET /v4/media/{source}/{source_id}/audio` downloads, converts and tags the file while the
connection stays open, then streams it. There are no jobs to create and poll, and no resuming:
`Range` is not supported and a failed download starts again from the beginning. Files are a few MB,
so repeating one is cheap, and the server needs neither job state nor a cache of finished files.

## Consequences

- Preparation errors arrive as `problem+json` before the stream starts.
- The client's read timeout must be at least `prepare_timeout_seconds` from `GET /v4/server`.
- Closing the connection cancels the download. Requests for the same file share one preparation,
  which stops when the last of them leaves.
- Continuing after the app is closed is the phone's job (ADR-0015), not the server's.
