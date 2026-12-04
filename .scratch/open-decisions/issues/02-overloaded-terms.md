# Overloaded terms in the glossary

Type: grilling

Status: resolved

## Question

Which names do we settle on where one word has several meanings?

- **Source**: YouTube as the origin of a track, or the playlist that disappears in a merge. The
  glossary calls the second one the merged playlist.
- **Sync**: syncing metadata, or downloading a playlist's files on every device. The glossary calls
  the second one the file sync flag. Does the column `is_sync_enabled` change its name too?
- **Queue**: the download queue or the play queue. The glossary forbids the bare word.
- **Module**: a feature of the server, or the code of one screen in the app (`modules/<screen>`).
- **Track** or song: the glossary picks track.
- **Generated cover**: the database calls it `none`.

Affects: the playlists, covers, playback and sync specs.

## Answer

- Source means only the origin of a track. The playlist that disappears in a merge is the merged
  playlist.
- The flag on a playlist is renamed to `is_file_sync_enabled`.
- Queue is never used alone, except inside the download repository.
- Feature is a part of the server (`media`, `sync`), as the contract and configuration already call
  it. Module is code, such as `modules/<screen>` in the app.
- Track, never song.
- The coloured cover with an icon is the default cover. The database keeps calling it `none`,
  because nothing is stored.
