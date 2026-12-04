# 01: Theme on the settings screen

**What to build:** the settings tab is a real screen instead of a placeholder. The user chooses a
light, dark or system theme there, sees it at once, and finds it unchanged after a restart. The
ticket also creates the one settings module that the other tickets use to read and save values in
the key-value store (ADR-0020).

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The choice is light, dark or system, with system as the default
- [ ] The theme changes at once, without a restart
- [ ] After a restart the app starts in the chosen theme, without first showing another one
- [ ] A missing or invalid stored value gives the default
- [ ] The settings module is tested with an in-memory store in place of the real one
- [ ] All texts exist in Polish and English
