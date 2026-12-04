# Where shared logic lives

Type: grilling

Status: resolved

## Question

- The original plan had a `core` package for sort keys, playlist merging, the download state machine
  and the sync engine. Sort keys and UUIDv7 are in `@ofo/database` now. Is `core` still needed, and
  for what?
- What is the download package called: `downloader` or `mobile-downloader`?
- In `@ofo/ui`, theme imports point at files and component imports at an `index.ts`. Unify them?

Affects: the downloads spec.

## Answer

- There is no `core` package for now.
- The imports of `@ofo/ui` stay as they are. A component has several files and one public entry,
  while a theme file is such an entry itself.

- Downloading gets its own package, `@ofo/downloader`, with the Expo part in a separate entry.
