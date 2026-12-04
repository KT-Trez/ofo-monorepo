# App settings live in a key-value store, not in the database

Settings such as the language are needed synchronously at startup, before the first screen renders.
They are kept in `expo-sqlite/kv-store`, which can be read synchronously, instead of a
`setting_local` table in the Drizzle schema. They are device-local state and do not sync.

## Consequences

- Settings have no schema or migrations, so the code reading one must validate it and fall back to a
  default.
- The store belongs to Expo, so it stays in `apps/mobile`. A desktop app brings its own.
