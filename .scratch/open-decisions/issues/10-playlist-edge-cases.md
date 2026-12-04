# Playlist merge, sort and search edge cases

Type: grilling

Status: resolved

Blocked by: 02

## Question

- Can a playlist be merged with itself? Presumably it is not offered.
- Is there a limit to the length of the title "{target} - {merged}" after several merges?
- Which sort mode does the target playlist have afterwards?
- Can a merge be undone?
- Sorting by name compares bytes today, so uppercase comes before lowercase and Polish letters come
  after "z". SQLite's `LIKE` ignores case only for ASCII letters, so a search for "żółw" would not
  find "ŻÓŁW". Is that acceptable?

Affects: the playlists spec.

## Answer

- Merging a playlist with itself is not offered.
- The title has no length limit, and the screen shortens it.
- The target playlist keeps its sort mode.
- A merge cannot be undone. The confirmation is enough.
- Sorting by name follows the rules of the language. Search ignores letter case and Polish
  diacritics, so "zolw" finds "Żółw". Both happen in the app's code, because SQLite cannot do it.
