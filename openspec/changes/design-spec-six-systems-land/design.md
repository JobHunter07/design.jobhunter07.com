# Design

Source of truth: `DESIGN.md` (repo root) + `src/design/tokens/scale.ts`
(`JH_APPROVED_DEFAULTS`, `JH_AA_TOKENS`, `JH_HEADER`, unit-tested in
`scale.test.ts`). Visual reference: Storybook
`Foundations/Design Specification` — Approved Defaults and Header
And Logo Standard sections render the decided values from the tokens,
never hand-typed copies.

Shared story CSS (`src/design/one-and-done.css`) carries the floor:
`min-height:3rem` (48px) on interactive elements, `.btn` radius
`--jh-radius-control` (12) with 48px floor, `.btn-primary` 56px,
`.card` radius `--jh-radius-card` (16) with on-scale padding,
`.kicker` DM Sans 12px. Gold borders/outlines/focus use
`--jh-gold-ink #7A5C00` (6.00:1 on cream; dark override `#D9B64A`,
8.03:1 on dark card); gold `#C9A227` remains fill-only with dark ink
(6.59:1). Slate `#94A3B8` is dark-surface only (5.71–6.96:1); the one
light-surface slate border became `#475569` (7.58:1), and dark-surface
`#64748B` small text (3.4–3.75:1, fail) became `#94A3B8`.

QA: TDD unit tests red-first for the defaults/tokens/header standard;
Playwright `playwright/design-spec.spec.ts` asserts the Foundations
story renders the defaults + header standard; `npm run check:harness`
is the gate; visual compare screenshots in `assets/` (desktop/iPad/
phone) vs the pre-change story, divergences named in test-results.md.
