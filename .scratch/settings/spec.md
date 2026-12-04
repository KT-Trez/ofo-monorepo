# App settings

Status: ready-for-agent

Phase: 1

## Problem Statement

The settings screen is a placeholder. The user cannot enter the media server's address, so nothing
that needs the server can work, and cannot change the theme, language or download rules.

## Solution

A settings screen with the media server address, theme, language, audio format and download rules.
Each change applies at once and is remembered on the device.

## User Stories

1. As a listener, I want to enter the address of my media server, so that the app can search and
   download.
2. As a listener, I want the address checked when I enter it, so that I learn about a mistake at
   once.
3. As a listener, I want to be told when the server works but has the media feature off, so that I
   know what to change.
4. As a listener, I want to choose a light, dark or system theme, so that the app suits me.
5. As a listener, I want the theme to change at once without a restart, so that I see the effect.
6. As a listener, I want the system theme by default, so that the app fits my phone.
7. As a listener, I want to choose Polish, English or the system language, so that I can read the
   app comfortably.
8. As a listener, I want to choose Opus or M4A, with Opus by default, so that I control the file
   format.
9. As a listener, I want to allow downloads outside Wi-Fi, off by default, so that I control data
   use.
10. As a listener, I want to turn off downloading right after adding, on by default, so that I can
    collect tracks first.
11. As a listener, I want my settings to survive a restart, so that I set them once.
12. As a listener, I want to optimise my custom covers through the media server, so that large
    photos do not take up space.
13. As a listener, I want to see how many covers were optimised, so that I know whether to run it
    again.

## Implementation Decisions

- Settings are device-local state in the key-value store (ADR-0020). A missing or invalid value
  falls back to the default.
- The address is checked with the public server information operation, which also returns the
  enabled features and the authentication mode.
- An address without a scheme is taken as `http://`. A valid address is saved even when the server
  does not answer, with a warning. Only text that is not an address is rejected.
- The release build has to allow plain HTTP, which Android blocks by default, because the media
  server on the home network uses it.
- The media server and the sync server have separate addresses (ADR-0013). Phase 1 shows only the
  first.
- Optimising covers is built with the covers spec, because it needs a new server operation and
  custom covers. This screen only starts it and shows the result.
- Reading and saving the language preference already works. Only its control is missing.
- The theme and language are applied before the first screen renders.

## Testing Decisions

- A good test saves a value and checks what the app reads back.
- Seam: one settings module with the key-value store behind it replaced by an in-memory one. This is
  a new seam.
- Cases: defaults, invalid stored values, each setting saved and read back.
- Maestro flow: change the theme and language, restart the app, and see that both stayed.

## Out of Scope

- The access token (see the server token spec).
- Settings synced between devices.
