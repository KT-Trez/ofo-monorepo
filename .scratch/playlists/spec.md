# Manage playlists

Status: needs-info

Blocked by: open-decisions 17

Phase: 1

## Problem Statement

The user can create a playlist and see it in the library, but its screen is a placeholder. It is not
possible to add tracks, arrange them, search, rename, merge or delete.

## Solution

The playlist screen shows the tracks in the chosen sort mode and offers search, a reorder mode and
playlist actions. A separate screen picks tracks from the whole library and saves the whole
selection at once.

## User Stories

1. As a listener, I want to open a playlist and see its tracks, so that I can play them.
2. As a listener, I want to rename a playlist, so that its title says what is inside.
3. As a listener, I want to delete a playlist without losing its tracks, so that I can tidy up
   safely.
4. As a listener, I want the adding screen to show my whole library with current tracks checked, so
   that I see what is in the playlist.
5. As a listener, I want to check and uncheck tracks and apply everything with "Save", so that I
   make many changes at once.
6. As a listener, I want to be asked before leaving with unsaved changes, so that I do not lose them
   by accident.
7. As a listener, I want to leave without a question when nothing changed, so that I am not
   bothered.
8. As a listener, I want a track to be in many playlists but at most once in each, so that there are
   no duplicates.
9. As a listener, I want new tracks to go to the end of the custom order, so that my arrangement
   stays.
10. As a listener, I want to sort by name or by custom order, ascending or descending, so that I can
    find tracks.
11. As a listener, I want sorting to leave the custom order untouched, so that I can always go back
    to it.
12. As a listener, I want each playlist to remember its sort mode on this device, so that I do not
    set it again.
13. As a listener, I want to drag tracks in reorder mode, so that I can arrange the playlist.
14. As a listener, I want dragging to work only in reorder mode, so that I do not move tracks while
    scrolling.
15. As a listener, I want the new order to survive a restart and apply to playback, so that it
    matters.
16. As a listener, I want to search by title and artist within the playlist, so that I find a track
    in a long list.
17. As a listener, I want to merge one playlist into another, so that I can combine them.
18. As a listener, I want to confirm a merge, so that I know the merged playlist will be deleted.
19. As a listener, I want removing a track from a playlist to leave it in the library, so that I do
    not lose the file.

## Implementation Decisions

- Saving the adding screen is one atomic write: inserts for newly checked tracks, deletes for
  unchecked ones, computed against the state when the screen opened.
- The custom order uses fractional sort keys (ADR-0007). Moving a track writes one row. The
  descending order reads the same keys backwards, and dragging there picks the neighbours
  accordingly.
- Reorder mode is available only under the two custom-order sort modes, and search is blocked while
  it is on.
- Search covers the title and the artist's name. A track without an artist matches by title only. It
  ignores letter case and Polish diacritics, so "zolw" finds "Żółw".
- Sorting by name follows the rules of the language. Sorting by name and search happen in the app's
  code, because SQLite compares bytes. The repository sorts by name in SQL today.
- Merge, in one atomic write: the merged playlist's tracks are appended to the target playlist in
  their order, tracks already there are skipped, the target gets the title "{target} - {merged}" and
  keeps its cover, and the merged playlist is deleted. The target also keeps its sort mode. A
  playlist cannot be merged with itself, and a merge cannot be undone. [1,2,3] and [3,4] give
  [1,2,3,4].
- Saving the adding screen responds within 500 ms (p95) with 5000 tracks on a phone of the Redmi
  Note 9 Pro class. Only the local reaction of the UI is measured.
- The repository already creates, renames, deletes, lists, sorts and appends one track. Saving a
  selection, moving, searching and merging are missing.

- Every change to a playlist's tracks also updates the change time of the playlist.

## Testing Decisions

- A good test sets up playlists, performs an operation and reads the resulting order.
- Seam: the playlist repository on an in-memory database. Prior art: its existing tests and the sort
  key tests.
- Cases: saving with additions and removals, moving to the start, middle and end in both directions,
  merging with duplicates, search without an artist.
- The 500 ms limit is checked by hand on a phone.
- Maestro flows: create a playlist, add tracks, save and reorder them; merge two playlists.

## Out of Scope

- The file sync flag, which appears in phase 2 (see the sync spec).
- Playlist covers (see the covers spec).
