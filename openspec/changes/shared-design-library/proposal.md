# Proposal

## Why

The seeker app and the Talent Hunter app now carry the same palette, the same
fonts, the same card CSS and two copies of the same sign-in card. Every shared
change is a copy-paste round, and the copies have already drifted once. The
design repo holds the stories and the docs for this material but publishes
nothing, so the apps cannot depend on it.

## What Changes

- Turn this repo into a package producer: `@jobhunter07/design-system`, built
  from the same sources Storybook renders, with types and a CSS entry point.
- Define what the package exports and what it must never contain (no app data,
  no network calls, no routing, no state).
- Version it with real semver. Phase 1 distributes by git tag
  (`#semver:^1`), which needs no registry account. Phase 2 moves the same
  artifact to npm under the `@jobhunter07` scope once the owner has registered
  it; that phase is written down here so the switch is a planned step, not a
  surprise.
- Document the consumption path for both apps, including the exact diff each app
  makes to adopt it.
- Keep every app self-contained: it keeps its own build, tooling, harness and
  deployment, and depends on this package only.

**BREAKING** for the apps at adoption time: their local `theme` module, `:root`
tokens and duplicated card CSS are replaced by the package import.

## Capabilities

### New Capabilities

- `design/package`: what the published artifact is — entry points, peer
  dependencies, supported module formats, semver policy, and the exclusions.
- `design/consumption`: how an app adopts and upgrades the package, and what an
  app may not do with it (fork, patch, copy).

### Modified Capabilities

None. This builds on `design/tokens` and `design/components` from
`sync-design-with-hunt`; it does not change their requirements.

## Impact

- New build config in this repo (library build alongside the Next app and
  Storybook), a release workflow, and a `package.json` export map.
- `JobHunter07/bounty` and `JobHunter07/hunt` gain a dependency and delete their
  local copies at adoption time.
- No runtime behaviour changes in any app: same pixels, one source.
