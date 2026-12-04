# 02: Language setting and the first Maestro flow

**What to build:** the user chooses Polish, English or the system language on the settings screen.
Saving the language already works and only its control is missing. The first Maestro flow checks
that the theme and language survive a restart.

**Blocked by:** 01

**Status:** resolved

- [x] The choice is Polish, English or the system language, with system as the default
- [x] All visible texts change at once
- [x] The language is read and saved through the settings module, and a value saved before this
      change still works
- [x] The flow changes the theme and language, restarts the app and checks both
- [x] The way to run the flow is written down, and the owner runs it

## Comments

- The flow is `apps/mobile/.maestro/settings.yaml` and the instructions are in the `README.md` next
  to it. Its steps were walked through by hand on an emulator; the owner still has to run it in
  Maestro.
- The design shows a toast after the change and has no system option. The option is here because the
  spec asks for it. The toast is left out: the spec does not mention it and the texts change at
  once.
