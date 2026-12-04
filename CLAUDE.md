# OFO monorepo

Personal music app: an Android client (Expo) that searches and downloads YouTube audio through a self-hosted NestJS media server on the home LAN, then plays it offline. Read `CONTEXT.md` for the domain language before naming anything.

## Working agreements

- Leave every change unstaged in the working tree. The owner reviews diffs and sorts them into WebStorm changelists; the index often holds their own staged work, so `git add`, `git stash`, `git rm --cached` and commits are theirs to run.
- Answer questions as questions: when asked "could we…?" or "why…?", explain and wait for a go-ahead before editing.
- Tests change only on request. If your change breaks a test, report which and why.

## Architecture boundaries

- `apps/mobile` is Android-only (ADR-0001). The browser target is `apps/storybook` alone.
- `@ofo/ui`, `@ofo/i18n` and `@ofo/database` import nothing from Expo; platform code sits behind a port or a driver entry such as `@ofo/database/expo` (ADR-0004).
- Repositories read first, then pass all writes to `runAtomic`; the atomic part holds writes only (ADR-0005).
- `@ofo/ui` holds no user-facing strings; text arrives through props from `@ofo/i18n`.
- Components implement only what the app's design uses; unused variants, sizes and states stay out.
- Code used by one screen lives in `modules/<screen>/{components,hooks,types.ts,constants.ts}` (e.g. `modules/library/`); `components/` holds only components shared across screens.

## Design

The design lives in two private artifacts on the owner's claude.ai account; read them with the Artifact tool (`action: "read"` with a `path`).

- App screens: https://claude.ai/artifact/TQ7Z9pRqNwqYwp14X7YPAB, all in `project/App.dc.html`.
- Design system (tokens, components, guidelines): https://claude.ai/artifact/6NaGc72XzPBU9xo4DX346L, starting from `project/README.md`.

Read the matching screen or component before building it. Where the design differs from a spec, an ADR or `CONTEXT.md`, those win; report the difference.

## Code conventions

- Enum-like values: `as const` object with PascalCase keys and a type via `ValueOf` from `type-fest`, e.g. `DownloadStatus.Queued`. Shared types for an area go in its `types.ts`.
- File suffixes: `*.entity.ts` (tables), `*.constants.ts` (their constants), `*.repository.ts` (classes extending the base `Repository`), `*.spec.ts`.
- Import by concrete path through package `exports` (e.g. `@ofo/database/schema/playlist.entity`). No `export *`; an `index.ts` is only the public entry of an `@ofo/ui` component or of a whole package (`@ofo/i18n`).
- Reach for `es-toolkit` before writing a utility by hand.
- Booleans start with `is`; code comments, JSDoc, `CONTEXT.md`, ADRs, specs and tickets are in English, with Polish UI names in brackets where they help.
- `sort-keys` is on everywhere except `packages/ui/src/theme/**` and the column lists inside `sqliteTable` (bracketed by `oxlint-disable/enable` comments).
- Styles take values from theme tokens; text containers use `minHeight`, fixed `height` is for exact geometry (covers, icons, progress bars).

## Testing

- Data: repositories on an in-memory SQLite database. App logic: plain TypeScript with fakes for network, files and sound. Server: HTTP requests and their answers.
- Components of `@ofo/ui` with behaviour: `@testing-library/react` on Vitest, rendered through `react-native-web`. Purely visual ones stay in Storybook.
- Whole app: a few Maestro flows in `apps/mobile/.maestro/` (its `README.md` says how to run them), each added with its screen. The owner runs Maestro and the E2E tests; write them, but do not run them.

## Toolchain gotchas

- Dependencies go through the pnpm catalog (strict). `minimumReleaseAge` blocks fresh releases: pick the newest allowed version and say which.
- A new native module means rebuilding the dev build (`pnpm --filter @ofo/mobile android`); Babel or Metro config changes need Metro restarted with `--clear`. Tell the owner when either applies.
- Unistyles registers themes once at startup: after adding a theme token, restart Storybook / Metro or the token reads as `undefined`.
- `@ofo/ui` keeps `react-native-web` as a devDependency and Storybook's Vite config keeps `resolve.dedupe`; both stop react-docgen from parsing React Native sources.

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature-slug>/`; GitHub Issues are disabled. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), recorded as a `Status:` line. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
