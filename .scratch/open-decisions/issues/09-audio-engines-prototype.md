# Audio engines prototype

Type: prototype

Status: open

## Question

Can `expo-audio` and `react-native-audio-api` work side by side, as ADR-0016 proposes?

- Starting the metronome must neither pause nor quieten the track.
- Do the media controls offer stop, and do they show the cover?
- Does Ogg Opus play?
- Is the click steady while the app is in the background?

Build this before any player or metronome UI. The result accepts or replaces ADR-0016.

Affects: the playback and metronome specs.
