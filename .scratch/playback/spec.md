# Play downloaded tracks

Status: needs-info

Blocked by: open-decisions 09

Phase: 1

## Problem Statement

Downloaded tracks cannot be played. The player screen and the mini player are placeholders.

## Solution

Starting a track builds a play queue from what is visible on screen. Playback continues across
screens and in the background, with full controls in the app and in Android's media controls.

## User Stories

1. As a listener, I want to start a track from a list, so that the rest of the list plays after it.
2. As a listener, I want playback to follow the order I see on screen, so that sorting also affects
   listening.
3. As a listener, I want to pause and resume, so that I can stop for a moment.
4. As a listener, I want to seek to any point, so that I can repeat a part.
5. As a listener, I want to go to the next and previous track, so that I can skip.
6. As a listener, I want the next track to start by itself, so that music does not stop.
7. As a listener, I want to see the elapsed and remaining time, so that I know where I am.
8. As a listener, I want tracks without a file on this device to be greyed out and skipped, so that
   playback does not break.
9. As a listener, I want playback to continue when I change screens or lock the phone, so that I can
   do other things.
10. As a listener, I want a mini player while something plays, so that I can return to the player.
11. As a listener, I want play/pause, next, previous, seek and stop in Android's media controls, so
    that I do not need to open the app.
12. As a listener, I want the cover, title and artist there, so that I know what is playing.
13. As a listener, I want stop to end playback and close the media controls, so that nothing stays
    behind.
14. As a listener, I want playback to work with no network and no server, so that I can listen
    anywhere.

## Implementation Decisions

- The player is a single engine outside React. The choice of audio library is proposed in ADR-0016
  and needs the prototype.
- The play queue remembers the list visible when playback starts, including one filtered by a
  search. Later changes to the list do not affect it.
- A track's status is checked when its turn comes. Tracks that are not downloaded are skipped, and
  one downloaded in the meantime plays.
- When a track fails to play because its file is missing, it becomes not downloaded and the player
  moves on.
- After the last track playback stops.
- When the playing track is deleted from the library, the player moves to the next one, or stops
  when there is none.
- Components read the player's state through React's built-in `useSyncExternalStore`, without a
  state library.
- Files are Ogg Opus or M4A. Android 10 and newer decode both natively.

## Testing Decisions

- A good test gives the player a list of tracks and checks what plays next.
- Seam: the play queue logic as plain TypeScript, with the audio engine behind a port. This is a new
  seam.
- Cases: skipping tracks without a file, first and last track, automatic advance, stop.
- Background playback and the media controls are checked by hand on a phone.
- Maestro flow, against the test media server: play a downloaded track and go to the next one.

## Out of Scope

- Windows and Linux media controls (phase 2).
- Shuffle and repeat, which the requirements do not mention.
- Streaming without a download.
