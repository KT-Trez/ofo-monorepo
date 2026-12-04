# Libraries for server data and player state

Type: grilling

Status: resolved

## Question

TanStack Query and Store were picked over Zustand, but the reason was not recorded and neither is in
the code. Write an ADR only if a library is chosen and the choice is hard to reverse.

- Does server data (search, server information) need TanStack Query?
- Does state outside React (player, metronome) need a library, or is React's `useSyncExternalStore`
  enough? ADR-0007 prefers few dependencies.

Affects: the search and playback specs.

## Answer

- TanStack Query is added together with the search screen, to make requests easier (pages of
  results, retries, caching).
- State outside React (player, metronome) uses React's built-in `useSyncExternalStore`, without a
  library.
- No ADR: both are easy to change.
