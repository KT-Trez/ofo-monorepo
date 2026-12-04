# Playlist order uses our own fractional sort keys

The custom order of a playlist is stored as a text `sort_key` per track, and a key between any two
others always exists. Moving a track therefore writes one row, where integer positions would rewrite
up to thousands and conflict between devices once sync arrives.

The algorithm is our own (`packages/database/src/core/sort-key.ts`) instead of the
`fractional-indexing` package. We keep external dependencies to a minimum, because that makes the
project easier to maintain in the long run.

## Consequences

- Keys are compared bytewise, with `track_uid` breaking ties.
- Appending lengthens the key by one character about every 61 tracks, so the 5000th appended track
  has a key of 82 characters.
- The keys are stored data: changing their format means recalculating the existing ones.
