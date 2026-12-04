# Deletes are hard, with no `deleted_at`

Deleting a track or playlist removes its row, and `ON DELETE CASCADE` removes its playlist entries
and device-local state. We chose this over soft deletes for simplicity: no query has to skip deleted
rows, and adding a deleted track again does not collide with the unique `(source, source_id)`.

## Consequences

- Deleted rows cannot tell the sync server anything. In phase 2 the app records pending deletions in
  a local `outbox` table, and the server keeps tombstones for a limited time to pass them on to
  other devices.
- A track deleted and added again is a new record with a new `uid`. Its earlier edits, playlist
  entries and default cover colour (ADR-0018) do not come back.
