# Browse, edit and delete tracks

Status: ready-for-agent

Phase: 1

## Problem Statement

The library screen lists playlists, but its tracks tab is a placeholder. The user cannot see all
tracks, correct metadata taken from YouTube, or remove a track.

## Solution

The tracks tab lists the whole library. A track can be opened to view and edit its metadata, and
deleted together with its file after confirmation.

## User Stories

1. As a listener, I want to see every track in my library, so that I can find one that is in no
   playlist.
2. As a listener, I want to see each track's download status, so that I know what I can play
   offline.
3. As a listener, I want tracks without a file on this device greyed out, so that I can tell them
   apart.
4. As a listener, I want to edit the title, so that I can clean up YouTube titles.
5. As a listener, I want to pick another artist from my library, so that tracks are credited
   correctly.
6. As a listener, I want to clear the artist, so that a wrong one is not shown.
7. As a listener, I want to edit the release date, so that it shows the real date and not the upload
   date.
8. As a listener, I want to see the file size, so that I know how much space it takes.
9. As a listener, I want my edits to survive a restart, so that I do not repeat them.
10. As a listener, I want to delete a track from the library, so that I can remove what I no longer
    listen to.
11. As a listener, I want to confirm the deletion, so that I do not lose a file by accident.
12. As a listener, I want deletion to remove the file from the phone, so that space is freed.
13. As a listener, I want a deleted track to disappear from all playlists, so that no dead entries
    remain.

## Implementation Decisions

- Editable fields: title, artist, release date, cover. File size is read-only and device-local.
- Edits change only the app's database. The tags inside the file are written by the server from
  YouTube data and are never changed later.
- The artist field assigns an existing artist or clears it. Artists come only from a source, so the
  user cannot type a new one. Renaming an artist is not a separate action.
- Deletion is hard (ADR-0008) and also removes the audio file. The current repository operation
  reads the file path but does not return it, so nothing can delete the file yet.
- Deleting a track that is downloading cancels the download first.

## Testing Decisions

- A good test checks the library's content after an edit or a deletion.
- Seam: the track repository on an in-memory database, as in the existing repository tests.
- Cases: each field, clearing the artist, rejecting an empty title, deletion cascading to playlists
  and device-local state, the path of the file to delete.

## Out of Scope

- Writing tags to files.
- Changing covers (see the covers spec).
