# Proposal

## Why

The design repo is supposed to be the source of truth for JobHunter07 design,
but it is not: `src/design/tokens/theme.ts` still carries the older palette
(`primary #4E6D4F`, `secondary #F59E0B`), while the seeker app ships
`--green-950 #2C4A3B` and the gold family `#C9932B`. The two apps copy the
seeker app's `:root` block, its fonts, its icon subset and its card CSS by hand,
so "current design" means "whatever the last person pasted". Nothing here
matches what users actually see, so nothing here can be published or trusted as
a reference.

## What Changes

- Bring this repo up to the design the seeker app (`JobHunter07/hunt`) actually
  ships: the `:root` token block, the type scale and fonts, the Material Symbols
  subset, and the shell, card and control CSS.
- Replace `src/design/tokens/theme.ts` with a token module derived from that
  block, so hex values exist in one place and the palette cannot drift again.
- Port the components that are genuinely shared — the sign-in card first — and
  give each one a story, since a story is its documentation and its regression
  check.
- Add a drift check that compares this repo's tokens with the seeker app's
  `:root` block, so a change made in the app cannot silently pass here.
- Record the seeker app's commit as the baseline this sync was taken from.

## Capabilities

### New Capabilities

- `design/tokens`: the palette, type scale, spacing, radii and shadows, with the
  rule that raw values live only in the token module.
- `design/components`: the shared component contracts — props, states,
  accessibility requirements and the story that proves each one.
- `design/fonts-and-icons`: the self-hosted font set and the vendored Material
  Symbols subset, and how they are regenerated.

### Modified Capabilities

None. This repo has no existing specs; the change establishes them.

## Impact

- `src/design/tokens/`, `src/index.css`-equivalent styles, `app/globals.css`,
  `src/stories/`, `src/components/`.
- A new `scripts/check_design_drift.py` wired into `npm run check:harness`.
- Consumers are unaffected until the shared package lands; this change only
  makes this repo honest about what "current design" is.
