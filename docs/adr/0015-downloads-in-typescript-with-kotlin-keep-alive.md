# Downloads run in TypeScript, kept alive by a small Kotlin module

Not built yet. Downloads have to continue after the app is closed, which on Android takes a
foreground service. The queue, state machine, transfer and verification will be TypeScript on
`expo/fetch` and `expo-file-system`. Our own Kotlin module only starts, updates and stops the
foreground service and its notification. This gives full access to the status, headers and body of a
failed response, which the error codes (ADR-0012) need. The native part uses only stable platform
interfaces, so it should need no upkeep.

## Consequences

- The logic sits behind ports (`HttpTransfer`, `FileSink`, `NetworkMonitor`, `KeepAlive`, `Clock`)
  and is tested without a phone. It lives in the package `@ofo/downloader`, with the Expo adapters
  in a separate entry (ADR-0004), so a desktop app can reuse it.
- The service has the type `dataSync`, which Android 15 limits in time. What happens to the download
  queue at that limit is still open and needs a prototype.
