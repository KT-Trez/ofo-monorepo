# Repositories read first, then hand all writes to one atomic call

`@ofo/database` must work with `expo-sqlite` on the phone and, if the desktop app uses Tauri
(ADR-0004), with `tauri-plugin-sql`. The latter runs queries on a connection pool, so it cannot
offer interactive transactions. Repositories therefore always `await`, do their reads first, and
pass every write to `runAtomic(queries)`, which a driver can run as a transaction or send as one
batch.

## Consequences

- Nothing inside the atomic part can read what it has just written. Rows being inserted are
  referenced by a natural-key subquery, and races are absorbed by `ON CONFLICT`.
- Drizzle's `db.transaction` is used only inside a driver, never in a repository.
