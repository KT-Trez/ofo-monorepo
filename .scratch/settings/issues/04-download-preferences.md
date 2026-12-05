# 04: Download preferences

**What to build:** the user chooses the audio format, whether files download outside Wi-Fi, and
whether a track downloads right after adding. The values are saved now and take effect when search
and downloads are built.

**Blocked by:** 01

**Status:** resolved

- [x] The format is Opus or M4A, with Opus as the default
- [x] Downloading outside Wi-Fi is off by default
- [x] Downloading right after adding is on by default
- [x] Each value survives a restart, and a missing or invalid one gives the default
- [x] Other modules can read the values through the settings module

## Comments

- The settings are `audioFormat`, `downloadAfterAdding` and `downloadOnWifiOnly` in
  `apps/mobile/src/settings/`. Nothing uses them yet.
- The Wi-Fi setting is stored the way the design words it, "Download only on Wi-Fi" (Pobieraj tylko
  przez Wi-Fi), and is on by default. This is the same as downloads outside Wi-Fi being off.
- The design also has an autoplay switch (Autoodtwarzanie), which no settings ticket asks for. It is
  left out.
