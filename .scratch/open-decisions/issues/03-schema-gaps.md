# Schema gaps before real data exists

Type: grilling

Status: resolved

## Question

The schema differs from the original data model in four places. Which side is right?

- `playlist_track` has no `updated_at`, which sync needs (ADR-0009). Proposed earlier: add it. Does
  changing the tracks of a playlist also change `playlist.updated_at`?
- `artist.source` and `artist.source_id` are required, so an artist typed by the user cannot be
  saved, although the glossary and the track library spec allow it. Proposed earlier: make them
  optional, both or neither.
- `playlist_local.last_opened_at` is required and defaults to now. The library's order relies on it.
  Keep it?
- Artists without tracks are never removed. When should they be, if at all?

Affects: the track library, playlists and sync specs.

## Answer

- `playlist_track` gets `updated_at`.
- Changing the tracks of a playlist also changes `playlist.updated_at`. How that plays with
  conflicts is left to "Playlist conflicts in sync" (phase 2).
- There are no artists typed by the user. `artist.source` and `artist.source_id` stay required. If
  the need comes, a source such as `manual` can be added.
- `last_opened_at` stays required and defaults to now.
- Artists without tracks are not removed.

Code changes are in the maintenance issues 03 to 05.
