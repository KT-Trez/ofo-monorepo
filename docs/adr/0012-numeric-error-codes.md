# Errors carry a numeric code from one registry

Server errors are `application/problem+json` (RFC 9457) with a numeric `code`: 1xxx general, 2xxx
media, 3xxx sync. The app stores the code in `track_local.error_code` and derives the message from
it, so the database holds no error text. The range 9000-9999 is reserved for codes the app sets
itself, such as 9001 for an interrupted download, which lets both kinds share one column.

## Consequences

- Codes are only appended to a group, never changed or reused, because devices have them stored.
- Clients must tolerate unknown codes.
- Server messages (`title`, `detail`) are always in English, whatever the app's language.
