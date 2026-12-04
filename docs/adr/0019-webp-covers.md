# Covers from the media server are WebP, not AVIF

The media server returns original covers as 16:9 WebP of at most 1280x720. AVIF compresses better,
but Android decodes it natively only from version 12, and the app supports Android 10 (ADR-0001).
WebP is decoded natively on every supported version and is smaller than JPEG. If the minimum version
rises, AVIF can be added through the `Accept` header without changing the rest of the contract.

Custom covers get the same form. The app sends the image to the media server, which returns the
converted one and stores nothing, so the app needs no image library. When the server is unreachable,
the image is saved as it is and can be converted later.
