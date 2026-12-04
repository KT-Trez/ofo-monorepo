---
status: proposed
---

# Player and metronome are singletons outside React, on two audio engines

Not built yet. The player must outlive any screen, so the player and the metronome would be
singletons outside the React tree. Tracks would play through `expo-audio`, which provides background
playback and the system media controls. The metronome would use `react-native-audio-api`, which
schedules sounds with sample accuracy.

A prototype has to confirm that starting the metronome neither pauses nor ducks the track, since two
engines can compete for audio focus. It also has to check that `expo-audio` supports the stop button
and the cover in the media controls.
