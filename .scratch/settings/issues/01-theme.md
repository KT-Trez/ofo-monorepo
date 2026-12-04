# 01: Theme on the settings screen

**What to build:** the settings tab is a real screen instead of a placeholder. The user chooses a
light, dark or system theme there, sees it at once, and finds it unchanged after a restart. The
ticket also creates the one settings module that the other tickets use to read and save values in
the key-value store (ADR-0020).

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] The choice is light, dark or system, with system as the default
- [x] The theme changes at once, without a restart
- [x] After a restart the app starts in the chosen theme, without first showing another one
- [x] A missing or invalid stored value gives the default
- [x] The settings module is tested with an in-memory store in place of the real one
- [x] All texts exist in Polish and English

## Comments

- The native splash screen still follows the system theme, because Android draws it before the app's
  code runs. The first screen of the app is already in the chosen theme.
- The settings module is `apps/mobile/src/settings/`. New settings go into `createSettings`.
