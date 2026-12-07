# Tasks

## 1. Record the baseline

- [ ] 1.1 Capture the seeker app's `main` SHA and write `.harness/design-baseline.json`.
- [ ] 1.2 Copy the `:root` block, the 7 `@font-face` blocks and the Material Symbols payload from `JobHunter07/hunt` `src/index.css`, split into `tokens.css`, `fonts.css`, `base.css`, `components.css`.
- [ ] 1.3 Copy `icon-subset.json` and the generator script; document that both are generated.

## 2. Tokens

- [ ] 2.1 Write `src/design/tokens/palette.ts` from the copied `:root` values.
- [ ] 2.2 Write `semantics.ts` mapping surface/text/muted/primary/accent/danger/line onto the palette.
- [ ] 2.3 Write `scale.ts` for type, spacing, radius and shadow.
- [ ] 2.4 Write `scripts/build-tokens.mjs` and generate `tokens.css`; fail the gate if the committed file differs from the generated one.
- [ ] 2.5 Delete the stale `src/design/tokens/theme.ts` and point its importers at the new module.
- [ ] 2.6 Update `ThemePalette.stories.tsx` to render the real palette, light and dark if both exist.

## 3. Drift check

- [ ] 3.1 Write `scripts/check_design_drift.py` with the skip path for a missing sibling checkout.
- [ ] 3.2 Add `.harness/design-divergences.json` and print its entries.
- [ ] 3.3 Wire `check:drift` into `check:harness` and prove it fails on a seeded difference.

## 4. Components

- [ ] 4.1 Port `AuthCard` (Sign In / Create Account tabs, Google row, reveal, strength meter) with its props contract; add stories for default, create-account, disabled Google, error and loading.
- [ ] 4.2 Port `fields` and `entries` primitives only where a story proves them; leave app-specific editors behind.
- [ ] 4.3 Add a `card` family story that shows the shell + card together, matching a real screen.
- [ ] 4.4 Run `npx vitest run` and the Playwright visual test; add the Ubuntu baseline.

## 5. Documentation and gate

- [ ] 5.1 Update `docs/AGENTS_README.md` to describe the new layout.
- [ ] 5.2 Record the palette decision in `docs/decisions/` with the baseline SHA.
- [ ] 5.3 `npm run check:harness` passes; `npx openspec validate --all` passes.
- [ ] 5.4 Confirm Storybook deploy still succeeds and the site serves the new build.
