# Search and add tracks

Status: ready-for-agent

Phase: 1

## Problem Statement

The user wants to find music on YouTube and add it to the library from the phone. The media server
can already search, but the app's search screen is a placeholder, so there is no way to add a track.

## Solution

The search screen sends a query to the media server and lists matching videos with cover, title,
artist and duration. Adding a result puts the track in the library and, by default, straight into
the download queue.

## User Stories

1. As a listener, I want to search YouTube by text, so that I can find a track without leaving the
   app.
2. As a listener, I want results to contain only videos, not YouTube playlists, so that every result
   can be added as one track.
3. As a listener, I want to see the cover, title, artist and duration of a result, so that I can
   pick the right version.
4. As a listener, I want a result without a known artist to say "Unknown artist", so that the row is
   not blank.
5. As a listener, I want to load more results, so that I am not limited to the first page.
6. As a listener, I want to add a result with one action, so that building the library is quick.
7. As a listener, I want an added track to appear in the library at once with its download status,
   so that I know it worked.
8. As a listener, I want the download to start by itself after adding, so that I do not have to ask
   twice.
9. As a listener, I want to turn that automatic download off, so that I can collect tracks first and
   download later.
10. As a listener, I want to see which results are already in my library, so that I do not add them
    again.
11. As a listener, I want the same video to exist in the library only once, so that there are no
    duplicates.
12. As a listener, I want search to work on mobile data too if the server is reachable, so that the
    Wi-Fi rule limits only file downloads.
13. As a listener, I want a clear message when the media server is unreachable or not configured, so
    that I know what to fix.
14. As a listener, I want failed and cancelled downloads to stay visible on this screen, so that I
    can retry them (see the downloads spec).

## Implementation Decisions

- Searching goes through the media server. Only the covers of the results load straight from
  YouTube, from the thumbnail address the server returns. They are for preview and are not saved.
  Keeping an original cover on the device goes through the server (see the covers spec).
- A result without a thumbnail has no cover address and shows the default cover. Its colour can
  change after adding, because the track gets its `uid` only then (ADR-0018).
- Search uses the existing contract operation, with 20 results per page by default, at most 50, and
  an opaque cursor for the next page.
- Adding a track finds or creates the artist, then the track, then its device-local state, in one
  atomic write (ADR-0005). The repository operation exists.
- The initial download status is queued when automatic download is on, otherwise not downloaded.
- A result that is already in the library shows its download status instead of "Add". Failed and
  cancelled ones offer a retry, and a track that was never downloaded offers a download.
- Requests go through TanStack Query, which is added with this screen.
- There is no preview before downloading.
- Error messages are derived from the numeric code (ADR-0012). Text coming from the server stays in
  English.

## Testing Decisions

- A good test checks what ends up in the library after adding a result, not which queries ran.
- Seam: the track repository on an in-memory database, as the existing repository tests do.
- Cases: new artist and track, existing artist, no artist, the same video twice, automatic download
  on and off.
- Maestro flow, against the test media server: search for a track, add it, and see it in the
  library.

## Out of Scope

- Searching by link. It was optional, and the contract has no operation for it.
- YouTube playlists.
- Sources other than YouTube.

## Further Notes

- Paging is emulated on the server: `yt-dlp` fetches all results up to the requested page. Whether
  it behaves well for distant pages has not been checked.
