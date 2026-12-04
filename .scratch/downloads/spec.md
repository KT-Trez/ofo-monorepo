# Download tracks to the device

Status: needs-info

Blocked by: open-decisions 06

Phase: 1

## Problem Statement

Tracks in the library are only metadata until their audio file is on the phone. The database has
download statuses and a download queue, and the server can deliver files, but nothing in the app
downloads them.

## Solution

Queued tracks download from the media server in the background, up to three at a time, and continue
after the app is closed. The user sees progress, can cancel, and retries failed downloads by hand
from the error section.

## User Stories

1. As a listener, I want queued tracks to download by themselves, so that I can play them offline.
2. As a listener, I want up to three downloads at once, so that the queue moves quickly.
3. As a listener, I want downloads to continue after I close the app, so that I do not have to keep
   it open.
4. As a listener, I want a notification while downloads run, so that I know something works in the
   background.
5. As a listener, I want downloads to run only on Wi-Fi by default, so that I do not use up mobile
   data.
6. As a listener, I want to allow downloads on mobile data, so that I can decide for myself.
7. As a listener, I want to see that the server is preparing a file, and then progress in bytes, so
   that I know it is not stuck.
8. As a listener, I want to cancel a queued or running download, so that I can stop what I do not
   need.
9. As a listener, I want a cancelled track to stay in the library without a file, so that I can
   download it later.
10. As a listener, I want to download a track that has no file, so that I can fetch it on demand.
11. As a listener, I want failed and cancelled downloads always visible in the error section of the
    search screen, so that I do not miss them.
12. As a listener, I want to know why a download failed, so that I can tell a private video from a
    network problem.
13. As a listener, I want to retry a failed download myself, so that the app does not repeat
    hopeless attempts.
14. As a listener, I want a download interrupted by the app being killed to be shown as failed, so
    that it does not look active forever.
15. As a listener, I want the file checked after downloading, so that a broken file is not shown as
    downloaded.
16. As a listener, I want a track whose file has disappeared to go back to not downloaded, so that
    the app does not try to play it.
17. As a listener, I want to choose Opus or M4A, so that the files suit my other devices.
18. As a listener, I want each device to have its own downloads, so that the same playlist can have
    different files on different phones.

## Implementation Decisions

- The architecture is in ADR-0015: logic in TypeScript behind ports, and a small Kotlin module that
  only keeps the process alive. The transfer itself is one HTTP request (ADR-0011). The logic lives
  in a new package, `@ofo/downloader`, with the Expo part in a separate entry, as in the database
  package.
- The download queue has no table of its own. It is the tracks with status queued, oldest first.
- Allowed status changes:
  - not downloaded → queued: the user asks for a download, or it starts after adding
  - queued → downloading: a slot is free and the Wi-Fi rule allows it
  - queued or downloading → cancelled: the user cancels
  - downloading → downloaded: the transfer succeeded and the file was verified
  - downloading → failed: server, network or verification error, or the app was killed
  - failed or cancelled → queued: only by hand
  - downloaded → not downloaded: playing failed and the file turned out to be missing. Files are not
    checked on start
- File path, size and format are set exactly when the status is downloaded. An error code is set
  exactly when it is failed. The database enforces both.
- There is no pausing, resuming or automatic retry. A full server (503) also counts as a failure.
- The client's read timeout is at least the server's preparation timeout.
- Cancelling closes the connection, and partial files are removed. Deleting a track that is
  downloading cancels it first.
- The file is written to a temporary place, verified and moved to its final one, and only then does
  the status become downloaded. A retry overwrites what an interrupted attempt left behind. Only the
  download queue changes statuses.
- Verification compares the file size with `Content-Length`. The duration is not compared, because
  YouTube's value can be rounded and a good file would be rejected on every attempt.
- Files live in the app's private directory, so no storage permission is needed.
- Local error codes: 9001 interrupted, 9002 disk full, 9003 verification failed, 9004 network
  unreachable.
- Notifications need the user's permission on Android 13 and newer.

## Testing Decisions

- A good test drives the queue through its ports and checks the resulting statuses and files.
- Seam: the download queue's public interface with fake ports and an in-memory database. This is a
  new seam, the highest one that does not need a phone.
- Prior art: the download repository tests.
- Cases: three at a time, order, the Wi-Fi rule, cancelling in both states, each kind of failure,
  verification, restart after being killed.

## Out of Scope

- Resuming partial transfers, pausing, automatic retries.
- Downloading for the file sync flag (see the sync spec).
