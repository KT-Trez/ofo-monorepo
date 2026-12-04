# Playlist conflicts in sync

Type: grilling

Status: open

## Question

Changing the tracks of a playlist also changes `playlist.updated_at`, and the last write wins for
the whole record (ADR-0009). Adding a track on one device can therefore undo a rename made earlier
on another. How does the sync mechanism deal with that?

Phase 2. Affects: the sync spec and ADR-0009.
