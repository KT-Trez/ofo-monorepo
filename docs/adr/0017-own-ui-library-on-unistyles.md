# Own UI components on Unistyles 3

The app has its own design system, and a ready-made component library would have to be overridden
all the time to match it. `@ofo/ui` therefore has its own components, with only the variants the app
uses.

They are styled with Unistyles 3 instead of React Native's plain `StyleSheet`. It gives light and
dark themes and design tokens directly in the styles, with a syntax almost the same as `StyleSheet`.
We accept a heavier dependency here, despite preferring few of them (ADR-0007), because every
component relies on themes and tokens.

## Consequences

- Accessibility, gestures and edge cases of the components are ours to get right.
- Unistyles brings a native module and a Babel plugin, so the app needs a development build.
- The app and `@ofo/ui` must share one copy of Unistyles. The Metro and Storybook configurations
  enforce it.
