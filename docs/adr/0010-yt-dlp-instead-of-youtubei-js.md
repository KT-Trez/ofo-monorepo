# `yt-dlp` instead of `youtubei.js`

The media server used to reach YouTube through `youtubei.js`. It broke, or risked breaking, whenever
YouTube changed something, and `yt-dlp` is more dependable to maintain, so the server now runs the
`yt-dlp` binary. Our own package `@ofo/ytdlp` wraps it: it starts the process and returns typed
results and errors, and knows nothing about HTTP or NestJS.

## Consequences

- The server needs `yt-dlp`, `ffmpeg`, `ffprobe` and a JavaScript runtime for `yt-dlp` next to it,
  all included in the Docker image.
- `yt-dlp` has to be kept up to date. An outdated one is reported as error 2022.
- Errors are recognised by matching the text of `stderr`, which can change between versions. The
  patterns are kept in one file with tests.
- Mapping error kinds to API codes (ADR-0012) belongs to the server, not to the package.
