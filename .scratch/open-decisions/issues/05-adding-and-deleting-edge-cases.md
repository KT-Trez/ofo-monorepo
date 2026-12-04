# Adding and deleting edge cases

Type: grilling

Status: resolved

Blocked by: 02

## Question

What happens in these situations?

- The user adds a video that is in the library with status failed or cancelled. Does it only stay as
  it is, or is the download retried?
- The user deletes a track while it is downloading.
- The user deletes the track that is playing.
- The user adds a deleted track again. It is a new record with a new default cover colour and
  without earlier edits or playlist entries (ADR-0008). Is that acceptable?

Affects: the search, downloads and track library specs.

## Answer

- A search result that is already in the library shows its status instead of "Add". Failed and
  cancelled ones offer a retry, and a track that was never downloaded offers a download.
- Deleting a track during its download asks for the usual confirmation, cancels the download, and
  removes the track and the partial file.
- Deleting the playing track moves the player to the next one, or stops it when there is none.
- A deleted track added again is a new record. That is accepted.
