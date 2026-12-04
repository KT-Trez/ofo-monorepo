# Open decisions

Label: wayfinder:map

## Destination

Every spec under `.scratch/` has its open decisions settled, so it can be marked `ready-for-agent`
and split with `/to-tickets`.

## Notes

- Use the `grilling` and `domain-modeling` skills. Use the vocabulary of `CONTEXT.md` and respect
  `docs/adr/`.
- The owner decides. An agent may recommend an answer but does not resolve a grilling ticket alone.
- After resolving a ticket, update the specs it names. When nothing blocks a spec any more, change
  its status.
- The code is the truth for what exists. These questions were collected before the latest changes.
- Phase 1 comes first. Tickets 12 to 14 and 18 can wait for phases 1.5 and 2.
- Decisions made before this map are in `docs/adr/`.

## Decisions so far

- [Language of the docs](issues/01-language-of-the-docs.md): English, with Polish UI names in
  brackets.
- [Schema gaps before real data exists](issues/03-schema-gaps.md): playlist entries get a change
  time, changing them touches the playlist, and artists always come from a source.
- [Adding and deleting edge cases](issues/05-adding-and-deleting-edge-cases.md): results in the
  library show their status with a retry, and deleting cancels a download or moves the player on.
- [Overloaded terms in the glossary](issues/02-overloaded-terms.md): feature is the server's, module
  is code, and the cover without an image is the default cover.
- [Download pipeline and verification](issues/04-download-pipeline.md): only the size is verified,
  and missing files are noticed when playing fails.
- [Play queue behaviour](issues/07-play-queue-behaviour.md): the queue is the list visible at the
  start, and files are checked when their turn comes.
- [Playlist merge, sort and search edge cases](issues/10-playlist-edge-cases.md): merging stays
  simple, and sorting and search understand Polish.
- [Cover files and bulk actions](issues/11-cover-files.md): the server converts custom covers on
  request, and unused files are deleted when their last record lets go.
- [Token lifecycle](issues/12-token-lifecycle.md): the token stays an environment variable.
- [Libraries for server data and player state](issues/16-state-libraries.md): TanStack Query with
  the search screen, and no library for state outside React.
- [Metronome metre](issues/08-metronome-metre.md): a choice of metres with an accent on the first
  beat, 4/4 by default.
- [Where shared logic lives](issues/15-package-boundaries.md): no `core` for now, and downloading is
  `@ofo/downloader`.

## Not yet specified

- The desktop app (Windows and Linux): its screens, its media controls (SMTC and MPRIS), where it
  keeps files and how it downloads. Waits for "Desktop shell prototype".
- The home tab. The app has one, but no requirement says what it shows.

## Out of scope

- iOS, macOS and a web app.
- Advertisements and announcements.
- Access to the media server from outside the home network.
