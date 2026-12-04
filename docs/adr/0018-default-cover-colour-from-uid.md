# The default cover's colour is computed from the record's uid

A default cover must look the same after a restart and on every device, without storing or syncing
anything. The colour is therefore a pure function of the `uid`: an FNV-1a hash with the MurmurHash3
finalizer picks the hue, and the fixed OKLCH lightness and chroma of the background and icon are
converted to hex. The finalizer keeps strings that differ only in their last characters from getting
similar hues.

## Consequences

- Changing the hash or the constants recolours every default cover, and devices on different app
  versions would disagree.
- A track deleted and added again gets a new `uid`, so also a new colour.
