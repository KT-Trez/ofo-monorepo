# 01: Set the minimum Android version to 10

**What to build:** the app installs only on Android 10 (API 29) and newer, as ADR-0001 says. Today
nothing sets the minimum, so Expo's lower default applies.

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] The generated Android project has a minimum SDK version of 29
- [x] The note about the missing setting is removed from ADR-0001
- [x] The owner is told that the development build has to be rebuilt

## Comments

- Set through `expo-build-properties` in `app.json`, together with plain HTTP from the settings
  ticket 03.
