# Own `useLiveQuery` instead of Drizzle's

Drizzle's `useLiveQuery` for `expo-sqlite` re-runs a query only when its `FROM` table changes. The
playlist list joins `playlist_local` and `playlist_track`, so it would show stale track counts and
order. Ours (`@ofo/database/hooks/use-live-query`) watches the `FROM` table and every joined table.
It learns about changes through `DatabaseClient.watchTables`, so it does not depend on the driver.

## Consequences

- `data` is `undefined` until the first result, rather than `[]`, so an empty state does not flash
  on startup.
- Only the `FROM` and joined tables are watched. A table used only inside a subquery does not
  trigger a refresh.
