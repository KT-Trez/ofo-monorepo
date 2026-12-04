# Maestro flows

Flows that check the whole app on an emulator or a phone. They run against a release build, because
a development build opens its launcher first and needs Metro.

1. Install Maestro once (it needs Java 17 or newer):

   ```bash
   curl -fsSL "https://get.maestro.mobile.dev" | bash
   ```

2. Start an emulator or connect a phone, then install the release build:

   ```bash
   pnpm --filter @ofo/mobile android --variant release
   ```

   The flows look for the package `pm.was.ofo`. If `apps/mobile/android` was generated with another
   name, generate it again first with
   `pnpm --filter @ofo/mobile exec expo prebuild --clean -p android`.

3. Run all flows:

   ```bash
   pnpm --filter @ofo/mobile test:maestro
   ```

The flows start by clearing the app's data on that device, so do not run them on the phone with your
own library.
