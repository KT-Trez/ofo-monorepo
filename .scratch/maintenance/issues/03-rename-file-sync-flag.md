# 03: Rename the playlist flag to file sync

**What to build:** the flag on a playlist that downloads its files on every device is called file
sync everywhere: in the database, the contract and the playlist card. Its current name suggests that
metadata sync can be turned off, and the server uses the same name for the `sync` feature.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The column is `is_file_sync_enabled` and existing playlists keep their value after the
      migration
- [ ] The contract uses the same name and the types of both sides are regenerated
- [ ] The playlist card and its story use the new name
- [ ] Tests that use the old name are updated
