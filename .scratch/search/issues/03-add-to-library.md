# 03: Add a result to the library

**What to build:** the user adds a result to the library with one action. From then on the result
shows the track's download status instead of "Add", also in later searches. Depending on the
setting, the track goes straight into the download queue.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] One action adds the track and its artist, and the result shows the download status at once
- [ ] The track is queued when downloading after adding is on, and not downloaded when it is off
- [ ] A result already in the library shows its status, also after a restart
- [ ] A track that was never downloaded offers a download, and a failed or cancelled one offers a
      retry. Both put it in the download queue
- [ ] Adding the same video twice, also by a quick double press, leaves one track
- [ ] When adding fails, the user is told and can try again
- [ ] Adding is tested on an in-memory database: new artist and track, existing artist, no artist,
      the same video twice, automatic download on and off
- [ ] All texts exist in Polish and English

## Notes

- The operations for adding and for queueing exist: `TrackRepository.add` and
  `DownloadRepository.enqueue`. The first has no tests yet.
- Until the downloads spec is built, a queued track stays queued.
- The default cover of a result can change its colour after adding (ADR-0018).
- The design plays a downloaded result from this list. That belongs to the playback spec.
- The error section (sekcja błędów) and the download queue on this screen belong to the downloads
  spec.
