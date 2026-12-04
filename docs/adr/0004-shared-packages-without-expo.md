# Shared packages do not depend on Expo

Phase 2 adds a desktop app that should reuse the schema, repositories, UI and translations.
`@ofo/ui`, `@ofo/i18n` and the core of `@ofo/database` therefore import nothing from Expo. Platform
code sits behind a port or in a separate driver entry, such as `@ofo/database/expo`.

The desktop shell itself is not decided. Tauri is the preferred candidate over Electron, pending a
prototype, and ADR-0005 already accounts for its limits.
