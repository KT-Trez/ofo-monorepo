# 04: Record when playlist entries change

**What to build:** every playlist entry has `updated_at`, and changing the tracks of a playlist also
updates the change time of the playlist.

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] The column exists and is required, and existing entries get a value in the migration
- [x] Adding a track to a playlist updates the playlist in the same atomic write
- [x] The note about the missing column is removed from ADR-0009
