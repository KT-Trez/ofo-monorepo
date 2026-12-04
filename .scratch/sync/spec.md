# Sync shared metadata between devices

Status: needs-info

Blocked by: open-decisions 13, 14, 18

Phase: 2

## Problem Statement

The library exists on one device only. On a second device the user would have to rebuild every
playlist by hand.

## Solution

After signing in, the app keeps shared metadata and covers the same on all of the user's devices
through the sync server. Audio files are not synced: each device downloads them from a media server,
automatically for playlists with the file sync flag.

## User Stories

1. As a listener, I want the app to work fully without an account, so that sync is my choice.
2. As a listener, I want to sign in with an external identity provider, so that I do not create
   another password.
3. As a listener, I want my tracks, artists, playlists, custom order and covers on every device, so
   that I set things up once.
4. As a listener, I want to make changes offline and have them synced later, so that I do not depend
   on the network.
5. As a listener, I want my existing library uploaded when I first sign in, so that I do not start
   from nothing.
6. As a listener, I want the same video added on two devices to become one track, so that there are
   no duplicates.
7. As a listener, I want deletions to reach my other devices, so that deleted tracks do not come
   back.
8. As a listener, I want a device that was offline for a long time to catch up, so that I can still
   use it.
9. As a listener, I want to set the file sync flag on a playlist, so that its files download on
   every device that can reach a media server.
10. As a listener, I want the Wi-Fi rule to apply to those downloads too, so that they do not use
    mobile data.
11. As a listener, I want to clear the flag without losing files, so that only new tracks stop
    downloading by themselves.
12. As a listener, I want download status, files, sort mode and settings to stay on each device, so
    that devices do not disturb each other.
13. As a listener, I want to delete everything the sync server holds about me, so that I control my
    data.

## Implementation Decisions

- The operations and record shapes are in the OpenAPI contract (ADR-0014). Identity and features are
  in ADR-0013, conflicts in ADR-0009, deletions in ADR-0008, the division of data in ADR-0002.
- Data belongs to the pair of issuer and subject from the token. The app signs in with the
  authorization code flow and PKCE.
- The app needs a local outbox of pending changes, the last cursor, and a constant device
  identifier.
- Pulled changes are applied a page at a time in one transaction with deferred foreign keys, because
  an artist may come after its track.
- Changes are pushed in the order artist, track, playlist, playlist entry. Pushing the same change
  twice gives the same result.
- When the server already has the same source and source ID under another identifier, it rejects the
  change and returns its record. The app moves its playlist entries to that record and removes its
  own duplicate.
- Deleting a track or playlist also deletes its playlist entries on the server, and other devices
  receive those deletions. An artist that still has tracks cannot be deleted.
- The server keeps tombstones for 90 days by default. A device with an older cursor gets error 3001,
  syncs from the beginning and reconciles its data.
- Covers are identified by the SHA-256 of their content. The app uploads a missing cover before the
  record that uses it.
- The first sync pushes the whole library in batches, then pulls.
- A synced track without device-local state counts as not downloaded. With the file sync flag it is
  queued.
- The sync feature stores its data in PostgreSQL through Drizzle.
- Validating a pushed change needs a hand-written transformation, because the type of the record
  depends on a field of its parent object, which `class-transformer` discriminators do not support.

## Testing Decisions

- A good test runs two devices against one server and checks that their libraries become equal.
- Seams: the HTTP interface of the sync feature, and the app's sync engine with a fake server and an
  in-memory database. Both are new.
- Cases: concurrent edits, the same video on two devices, deletion against an edit, an expired
  cursor, a repeated push, a first sync with existing data.

## Out of Scope

- Syncing audio files or settings.
- Merging changes to individual fields.
- Managing accounts, which belongs to the identity provider.
