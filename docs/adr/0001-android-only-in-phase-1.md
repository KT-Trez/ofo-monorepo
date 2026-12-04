# Android only in phase 1

`apps/mobile` is built for Android only, from Android 10 (API 29) up, with no iOS or web
configuration, dependencies or code, even though Expo could build for both. The app is for the
owner's own use and is installed by sideloading. `react-native-web` exists in the repo only so that
Storybook can render `@ofo/ui` in a browser.
