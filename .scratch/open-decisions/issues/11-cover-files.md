# Cover files and bulk actions

Type: grilling

Status: resolved

## Question

- Who deletes a cover file when no record uses it any more, and when?
- Are custom covers converted to WebP before the hash is computed, as the contract notes recommended
  for sync?
- For playlists "original cover" is never available. Is the action hidden or greyed out?

Affects: the covers and sync specs.

## Answer

- When a record stops using a cover, the app checks whether another one uses the same file, and
  deletes it if none does. There is no cleaning on start.
- A custom cover is converted by the media server when it is reachable, and otherwise saved as it
  is. The settings get an action that optimises covers through the server later.
- "Original cover" is hidden for playlists.
- The media server gets an operation that takes an image and returns it as WebP, cropped to 16:9 and
  at most 1280x720. It stores nothing.
- The action in the settings processes only custom covers saved without conversion. Each converted
  one replaces the old one at once in every track and playlist that uses it. Failed ones stay
  unchanged, the user sees how many succeeded, and running it again takes only the remaining ones.
