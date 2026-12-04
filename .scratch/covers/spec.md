# Change covers of tracks and playlists

Status: ready-for-agent

Phase: 1

## Problem Statement

Every track and playlist has a default cover. The user cannot use their own image or the original
YouTube cover, and changing covers one at a time would be tedious in a large library.

## Solution

The user selects several tracks or playlists and sets a custom cover, fetches the original covers,
or goes back to the default ones.

## User Stories

1. As a listener, I want every track and playlist to have a default cover at once, so that the
   library looks complete.
2. As a listener, I want a default cover to keep its colour after a restart and on other devices, so
   that I recognise it.
3. As a listener, I want to select several tracks with a long press and checkboxes, so that I can
   change them together.
4. As a listener, I want to select several playlists with a long press and icons on the tiles, so
   that it works in the grid too.
5. As a listener, I want to set one image as the cover of everything selected, so that they match.
6. As a listener, I want to fetch the original covers of selected tracks, so that I see the real
   artwork.
7. As a listener, I want fetched covers to work offline, so that they do not depend on the server.
8. As a listener, I want to remove a cover, so that the default one comes back.
9. As a listener, I want a clear message when the media server is unreachable, so that I know why
   the original covers did not arrive.

## Implementation Decisions

- The bulk action changes covers only, no other metadata.
- Tracks are shown as a list, playlists as a grid with two columns.
- A default cover stores nothing (ADR-0018) and is already implemented in the UI package.
- Custom and original covers are files named by the SHA-256 of their content, so identical images
  are stored once. A record holds the kind of cover and the hash, and the database enforces that
  they agree.
- Original covers come from the media server as 16:9 WebP (ADR-0019), with black bars removed. The
  server part is implemented, including revalidation with an ETag.
- Playlists have no original cover, so the action is hidden for them.
- A custom cover is converted by the media server when it is reachable, and otherwise saved as it
  is. An action in the settings converts the remaining ones later.
- The contract gets a new media operation that takes an image and returns it as WebP, cropped to
  16:9 and at most 1280x720. The server stores nothing. Its size limit has to fit a photo from a
  phone.
- The action in the settings takes only custom covers saved without conversion. Each converted cover
  replaces the old one at once in every record that uses it. Failed ones stay unchanged, and running
  the action again takes only what is left.
- When a record stops using a cover, its file is deleted unless another record uses it.

## Testing Decisions

- A good test checks the cover kind and hash of the records and which files exist afterwards.
- Seam: the track and playlist repositories on an in-memory database, with the file storage behind a
  port.
- Cases: one image for many records, going back to the default, the same image twice, a cover still
  used by another record, the server unreachable while a cover is set, optimising with some
  failures.

## Out of Scope

- Cropping and editing images.
- Sending covers to other devices (see the sync spec).
