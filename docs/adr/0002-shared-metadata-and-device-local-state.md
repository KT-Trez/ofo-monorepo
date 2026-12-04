# Shared metadata and device-local state live in separate tables

The same playlist can have different tracks downloaded on different devices, so what belongs to the
user and what describes one device are kept apart. `artist`, `track`, `playlist` and
`playlist_track` hold shared metadata and will sync in phase 2. `track_local` and `playlist_local`
hold device-local state and never leave the device. The split exists from phase 1, so that adding
sync does not mean separating columns of tables already in use.

## Consequences

- Download status, file data, sort mode and last-opened time go to a `*_local` table, never to the
  shared one.
- A track that arrives through sync has no `track_local` row and counts as not downloaded.
