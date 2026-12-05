# 04: Added tracks in the library

**What to build:** the tracks tab of the library lists the added tracks instead of a placeholder, so
the user sees that adding worked. A Maestro flow covers the way from a query to the library.

**Blocked by:** 03, and maintenance 07 for the Maestro flow

**Status:** ready-for-agent

- [ ] Every track in the library is listed with its default cover, title, artist and download status
- [ ] A track without an artist says "Unknown artist" (Nieznany autor)
- [ ] A track added on the search screen appears without a restart or a refresh
- [ ] An empty library says so and leads to the search screen
- [ ] A Maestro flow against the test media server searches for a track, adds it, and sees it in the
      library. The owner runs it
- [ ] All texts exist in Polish and English

## Notes

- Editing and deleting tracks, and greying out those without a file, belong to the track library
  spec, which builds on this list.
