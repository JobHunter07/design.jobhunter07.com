# Design

## Baseline

The sync is taken from the seeker app at a named commit, recorded in
`.harness/design-baseline.json`:

```json
{
  "source": "JobHunter07/hunt",
  "commit": "<sha>",
  "takenAt": "2026-12-06"
}
```

Everything below is copied or derived from that commit. A later change here is a
decision, not a sync; a later change there is drift the check reports.

## What the seeker app actually ships

Measured in the repo today:

| Surface | Where it lives | Size |
| --- | --- | --- |
| Tokens | `src/index.css` `:root` block | 2 lines of scales, ~20 tokens |
| Fonts | `src/index.css`, 7 `@font-face` blocks, base64 woff2 | part of 390 KB |
| Icons | `src/index.css` Material Symbols payload + `src/assets/icons/icon-subset.json` | 1.4 KB manifest |
| Shell, card, control CSS | `src/index.css` | the rest |
| Theme | `src/lib/theme.js` | 1.6 KB, MUI theme built from the tokens |
| Components | `src/components/` | `AuthCard`, `SyncStatus`, `fields`, `entries`, `markdown` |

The palette in the app:

```
--green-950 #2C4A3B  --green-900 #3C5F4C  --green-800 #446B54  --green-700 #5B8570
--green-100 #DCE9DE  --green-50  #EDF3EC  --cream #FAF6EE      --paper #FFFDF8
--sand #F1EAD9       --line #E3DCC8       --ink #22301F        --muted #6B7263
--clay #B96A32       --clay-bg #F7E8D8    --gold #C9932B       --gold-bg #FBF0D3
--red #B3402E        --red-bg #F9E3DC
--mono 'JetBrains Mono'  --sans 'DM Sans'  --serif 'DM Serif Display'
```

This repo's `src/design/tokens/theme.ts` says `primary #4E6D4F`,
`secondary #F59E0B`, `bg #F3F1EA`. It is the previous palette. It gets replaced,
not merged: a merge would produce a third palette.

## Shape of the token module

```
src/design/tokens/
  palette.ts     raw scales, the only place a hex appears
  semantics.ts   surface/text/muted/primary/accent/danger/line -> palette
  scale.ts       type, spacing, radius, shadow
  index.ts       export { palette, semantics, scale, cssVariables }
  tokens.css     the same values as CSS custom properties, generated
```

`tokens.css` is generated from the TypeScript module by
`scripts/build-tokens.mjs`, so the CSS and the JS cannot disagree. Components
consume the CSS variables; the MUI theme consumes the TS objects.

## The drift check

`scripts/check_design_drift.py` reads the `:root` block from a checkout of the
seeker app (path from `.harness/design-baseline.json`, or `DESIGN_SOURCE_DIR`),
parses `--name: value` pairs, and compares them with `tokens.css`.

- Missing token here, or different value → fail, listing both values.
- Token here and not in the app → warning only, because this repo leads on new
  tokens before the app adopts them.
- No checkout available → skip with a printed notice, and say so in the gate
  output, so CI stays green on a machine without the sibling repo.

Deliberate divergences live in `.harness/design-divergences.json` as
`{ "token": "--gold", "why": "...", "adr": "0007" }`; the check prints them so
they stay visible.

## Order of work

1. Tokens and fonts first — they are the substrate, and everything else
   inherits the fix.
2. Shell CSS next, so pages in Storybook render in the real chrome.
3. Components last, one at a time, each with its story.
4. The drift check goes in before the first component port, so it is the
   contract from the start.

## Risks

- **390 KB of CSS with embedded fonts.** Copying it wholesale into Storybook
  makes the deployed site heavy. Split it: `tokens.css`, `fonts.css`,
  `base.css`, `components.css`. The fonts stay base64 in Storybook, which is
  already the pattern in `.storybook/main.ts`.
- **Two MUI themes.** The app builds an MUI theme from the tokens; this repo is
  plain CSS plus MUI-free components. The theme module is derived from the same
  tokens so both stay true, and the design repo does not take an MUI dependency
  until a component needs one.
- **The sync goes stale the moment the app changes.** That is what the drift
  check is for; without it this change would repeat next month.
