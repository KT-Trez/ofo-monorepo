# Practise with a metronome

Status: needs-info

Blocked by: open-decisions 09

Phase: 1

## Problem Statement

The user practises to music and needs a steady click at the tempo of the track, without switching to
another app that would interrupt playback.

## Solution

A metronome in the app whose tempo is set by tapping. It plays together with the current track or on
its own.

## User Stories

1. As a practising listener, I want to set the tempo by tapping, so that I can match a track by ear.
2. As a practising listener, I want to see the current BPM while I tap, so that I know the result.
3. As a practising listener, I want any tempo from 30 to 300 BPM, so that slow and fast pieces both
   work.
4. As a practising listener, I want the metronome to play under the track, so that I can hear both.
5. As a practising listener, I want the track to keep its volume when the metronome starts, so that
   the music is not disturbed.
6. As a practising listener, I want the metronome to work while the track is stopped, so that I can
   practise without music.
7. As a practising listener, I want a steady click, so that I can rely on it.
8. As a practising listener, I want to turn it off without affecting the track, so that I can go
   back to just listening.
9. As a practising listener, I want a stronger click on the first beat of a bar, so that I do not
   lose my place.
10. As a practising listener, I want to choose the metre or turn the accent off, so that it suits
    the piece.

## Implementation Decisions

- The BPM is computed from the average interval between taps. After four taps it must be available.
- The metronome always plays at full volume.
- The metres are 2/4, 3/4, 4/4, 6/8 and no accent, with 4/4 as the default. In 6/8 the tempo counts
  each of the six beats.
- Neither the tempo nor the metre is remembered.
- The engine is separate from the player's (proposed in ADR-0016).

## Testing Decisions

- A good test gives a series of tap times and checks the BPM.
- Seam: the tap tempo calculation as a pure function, and the metronome with its audio engine behind
  a port.
- Cases: four even taps, uneven taps, results outside 30-300, which beats are accented in each
  metre.
- Steadiness and playing together with a track are checked by hand on a phone.

## Out of Scope

- Detecting the tempo of a track.
- Volume control of the click.
