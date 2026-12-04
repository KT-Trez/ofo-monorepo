# 06: Test UI components with Testing Library on Vitest

**What to build:** components of `@ofo/ui` that have behaviour can be tested with
`@testing-library/react` on Vitest. They render through `react-native-web`, as in Storybook. Purely
visual components stay in Storybook only.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] One component with behaviour, such as `Checkbox`, has a passing test, which proves that
      Unistyles works in this setup
- [ ] If Unistyles does not work there, the owner gets the findings before anything else is built
- [ ] `AutocompleteField`, `BottomSheet` and `Tabs` have tests of what the user sees and does
- [ ] The tests run together with the existing unit tests
