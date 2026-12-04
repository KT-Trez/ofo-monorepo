# Download pipeline and verification

Type: grilling

Status: resolved

Blocked by: 02

## Question

How exactly does a download move between statuses?

- Who sets downloading, downloaded with the file data, and failed with a code, and in what order
  relative to moving the file into place?
- Is the duration compared with the server's header, with the track's metadata, or measured on the
  phone? The earlier documents disagree. Is the tolerance 1 second?
- What happens when the duration is unknown, and when exactly is 9003 used?
- Are the files of up to 5000 tracks checked on every start, or only when a track is about to play?

Affects: the downloads spec.

## Answer

- Order: temporary file, verification, move into place, then the status downloaded with the file
  data. Only the download queue changes statuses. After an interruption the track is failed, and a
  retry overwrites the file.
- Verification compares only the size with `Content-Length`. A mismatch is 9003. The duration is not
  compared, because YouTube's value can be rounded and a good file would then be rejected on every
  attempt.
- The server sends the size and the measured duration but verifies neither. The check belongs to the
  app and does not exist yet.
- Files are not checked on start, to save resources. When a track fails to play, the app checks
  whether its file exists, and a track without one becomes not downloaded.
