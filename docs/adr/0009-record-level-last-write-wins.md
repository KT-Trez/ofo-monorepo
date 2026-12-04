# Sync conflicts: the last write wins for the whole record

When two devices change the same record before syncing (phase 2, not built yet), the version with
the newer `updated_at` replaces the other one entirely, and `device_id` breaks ties. We chose this
over merging individual fields for simplicity: merging would need a change time for every field in
the database, the contract and the server.

## Consequences

- Changing a track's title on one device and its cover on another keeps only the later change. The
  other is lost without a warning.
- Each playlist entry is its own record, so moving different tracks on two devices does not
  conflict.
- Changing the tracks of a playlist also updates the playlist's own `updated_at`, so it can override
  a rename made earlier on another device. How to handle that is left to phase 2.
- Every synced table needs `updated_at`. `playlist_track` does not have it yet.
- The server limits an `updated_at` from the future to its own time, and pulling changes uses a
  cursor issued by the server, so a wrong device clock does limited harm.
