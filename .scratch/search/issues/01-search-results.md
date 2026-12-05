# 01: Search results from YouTube

**What to build:** the user types a query on the search tab, confirms it, and sees the first page of
matching videos, each with its cover, title, artist and duration. When searching is not possible,
the screen says what to fix. TanStack Query is added with this ticket.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The query goes to the media server saved in the settings, and a changed address is used at
      once
- [ ] A result shows its cover, title, artist and duration
- [ ] A result without an artist says "Unknown artist" (Nieznany autor), and one without a thumbnail
      shows the default cover
- [ ] The cover loads straight from the address the server returned and is not saved in the library
- [ ] The user can tell apart: searching, nothing found, no server address set, server unreachable,
      and an error from the server
- [ ] Error messages come from the numeric code, and an unknown code gives a general message
      (ADR-0012)
- [ ] Searching does not depend on the Wi-Fi rule, which limits only file downloads
- [ ] One confirmed query is one request. Nothing is sent while typing, and nothing repeats by
      itself after an error, on returning to the app or screen, or when the network comes back
- [ ] The same query asked again soon after is answered from memory, and a new query cancels the one
      still running
- [ ] The existing check of the media server (`useMediaServerForm`) is reviewed: either it moves to
      TanStack Query, or the reason for leaving it is noted here
- [ ] All texts exist in Polish and English

## Notes

- Every search makes the server ask YouTube through `yt-dlp`, and the server neither caches nor
  limits searches. Too many of them can get its address blocked. TanStack Query repeats failed and
  stale requests by default, so this has to be turned off for search.
- Development and tests use a fake server with fixed results. Searching through the real one is
  limited to a few single queries at the end.
- The check of the media server is the only other request the app makes today.
- `Cover` in `@ofo/ui` shows only the default cover today, so it has to accept an image. The package
  imports nothing from Expo (ADR-0004).
- The design suggests queries while typing and lists recent searches. The contract has no operation
  for suggestions and the spec mentions neither, so both are left out.
