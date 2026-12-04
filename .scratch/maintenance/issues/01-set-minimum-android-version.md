# 01: Set the minimum Android version to 10

**What to build:** the app installs only on Android 10 (API 29) and newer, as ADR-0001 says. Today
nothing sets the minimum, so Expo's lower default applies.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The generated Android project has a minimum SDK version of 29
- [ ] The note about the missing setting is removed from ADR-0001
- [ ] The owner is told that the development build has to be rebuilt
