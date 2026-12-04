# OFO

OFO is a personal Android music app: it finds tracks on YouTube through a self-hosted media server on the home network, keeps them as files on the phone, and plays them back. The library metadata is the user's; the audio files belong to each device.

## Language

### Library

**Library**:
Every track the user has added on this device, whether or not its file is downloaded.
_Avoid_: Collection, catalogue

**Track**:
One YouTube video the user added to the library, identified by its source and source ID. Added at most once.
_Avoid_: Song, video, item, piosenka (Polish UI: „utwór”)

**Artist**:
The author shown for a track, taken from its source: for YouTube, the channel. A track may have no artist ("Unknown artist").
_Avoid_: Author, channel, creator (Polish UI: „autor”)

**Source**:
The external service a track or artist comes from. Today only YouTube.
_Avoid_: Provider, origin, platform

**Source ID**:
The identifier of a track or artist inside its source: the YouTube video ID or channel ID.
_Avoid_: YouTube ID, video ID, external ID

### Playlists

**Playlist**:
A named, user-ordered selection of tracks from the library. A track appears in a playlist at most once.
_Avoid_: List, album, mix

**Custom order**:
The order the user arranged a playlist's tracks in. It is stored; every other ordering is only a view.
_Avoid_: Manual order, position, index (Polish UI: „własna kolejność”)

**Sort mode**:
How a playlist is displayed on this device: custom order or by name, ascending or descending. Never changes the custom order.
_Avoid_: Sorting, order (alone)

**Reorder mode**:
The playlist screen state in which tracks can be dragged to change the custom order. Only available under a custom-order sort mode; blocks search.
_Avoid_: Edit mode, drag mode (Polish UI: „tryb zarządzania kolejnością”)

**Merge**:
Appending one playlist to the end of a target playlist, dropping duplicates, and deleting the appended playlist.
_Avoid_: Join, combine, concat (Polish UI: „łączenie playlist”)

**Merged playlist**:
The playlist that is appended to the target playlist in a merge and then deleted.
_Avoid_: Source playlist

**Target playlist**:
The playlist that survives a merge and keeps its cover; its title becomes "{target} - {merged}".

### Covers

**Cover**:
The image shown for a track or playlist.
_Avoid_: Thumbnail, artwork, image (Polish UI: „okładka”)

**Default cover**:
The cover of a track or playlist without an image: an icon on a colour derived from the record's identity, so it is the same on every device and after a restart. Nothing is stored.
_Avoid_: Generated cover, placeholder (Polish UI: „domyślna okładka”)

**Original cover**:
The track's YouTube thumbnail, fetched through the media server and stored on the device. Playlists never have one.

**Custom cover**:
An image the user picked for a track or playlist.

### Devices and data

**Shared metadata**:
Library data that belongs to the user and will sync between devices: artists, tracks, playlists, playlist membership and custom order, covers.
_Avoid_: Sync data, remote data

**Device-local state**:
Data that describes this device only and never leaves it: download status and file, sort mode, last-opened time, settings.
_Avoid_: Cache, local data (alone)

**Device**:
One installation of the app. The same playlist can have different tracks downloaded on different devices.

### Downloading

**Download**:
Fetching a track's audio file from the media server onto this device.
_Avoid_: Sync, fetch, import

**Download status**:
Where a track's file stands on this device: not downloaded, queued, downloading, downloaded, failed or cancelled.
_Avoid_: State, progress

**Download queue**:
The tracks waiting for or undergoing a download on this device, at most three at a time.
_Avoid_: Queue (alone), jobs

**Error section**:
The always-visible part of the search screen listing failed and cancelled downloads, with manual retry.
_Avoid_: Errors list, failed list (Polish UI: „sekcja błędów”)

**Retry**:
The user re-queueing a failed or cancelled download by hand. Nothing retries automatically.

**Interrupted download**:
A download that was in progress when the app was killed; on next start it counts as failed.

**Error code**:
The numeric reason a download or request failed, from the code registry. Server codes come from the media server; local codes (9000-9999) come from the app.
_Avoid_: Error type, error kind

### Servers

**Media server**:
The self-hosted server on the home network that searches YouTube and prepares audio files and original covers.
_Avoid_: Home server, backend, API (Polish UI: „serwer domowy”)

**Sync server**:
The phase 2 server that syncs shared metadata between the user's devices. Never stores audio.
_Avoid_: Cloud, account server

**Feature**:
A part of the single server program switched on by configuration: `media` or `sync`.
_Avoid_: Module, service, plugin

**File sync flag**:
A playlist marker meaning "download this playlist's files on every device that can reach a media server" (phase 2). Metadata syncs regardless.
_Avoid_: Hard sync, sync toggle (spec: „znacznik synchronizacji”, „twarda synchronizacja”)

### Playback

**Player**:
The single playback engine of the app, alive across screens, with the system media controls.
_Avoid_: Audio player, media player

**Play queue**:
The tracks the player goes through, in the order visible on screen when playback starts. Tracks without a file on this device are skipped when their turn comes.
_Avoid_: Queue (alone), playlist (for this meaning)

**Autoplay**:
Moving to the next track in the play queue when one ends.

**Metronome**:
A click track at 30-300 BPM that plays over (or without) the current track at fixed full volume. Its tempo is not remembered.

**Tap tempo**:
Setting the metronome's BPM from the average interval of the user's taps.

### Phases

**Phase 1**:
Android app, local metadata only, media server on the LAN without authentication.

**Phase 1.5**:
Phase 1 plus a shared token between the app and the media server.

**Phase 2**:
Desktop app, sync server with external identity provider accounts, file sync flag, desktop media controls.
