# 04: Download preferences

**What to build:** the user chooses the audio format, whether files download outside Wi-Fi, and
whether a track downloads right after adding. The values are saved now and take effect when search
and downloads are built.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] The format is Opus or M4A, with Opus as the default
- [ ] Downloading outside Wi-Fi is off by default
- [ ] Downloading right after adding is on by default
- [ ] Each value survives a restart, and a missing or invalid one gives the default
- [ ] Other modules can read the values through the settings module
