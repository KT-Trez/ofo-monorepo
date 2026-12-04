# Play queue behaviour

Type: grilling

Status: resolved

Blocked by: 02

## Question

The play queue follows the order visible on screen. What happens when:

- a search is active in the playlist when playback starts,
- the sort mode or custom order changes during playback,
- a track in the list finishes downloading during playback,
- the last track ends?

Affects: the playback spec.

## Answer

- The play queue remembers the list visible when playback starts, including one filtered by a
  search. Later changes to the sort mode, custom order or search do not affect it.
- Whether a track has a file is checked when its turn comes, so a track downloaded in the meantime
  plays.
- After the last track playback stops.
