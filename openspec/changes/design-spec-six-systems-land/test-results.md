# Test Results — Six-Systems Design Spec, Per-Site Scoreboard

Master record for Brian's "land it all" (2026-12-23). Each site crew
fills its own row when it lands: commit, tests, live evidence,
visual-compare shots, blockers. Defaults everywhere: button r12,
card r16, DM Sans kickers (mono out), Themes H1 Title Case,
Material Symbols Rounded, 48px floor / 56px primary, spacing scale
4/8/12/16/24/32/48/64/80, sage #446B54, burnt-orange #C75109.

| Site | Status | Commit(s) | Tests | Live evidence | Blockers / Brian check |
|---|---|---|---|---|---|
| Design (Storybook) | Landed 2026-12-23 | 7008b51 + 8214b15 (tsc fix) | scale.test.ts 12/12; check:harness; Playwright design-spec | design.jobhunter07.com Foundations story | Brian iPad check |
| Blog | _crew fills_ | | | | |
| Hunt | _crew fills_ | | | | |
| Bounty | _crew fills_ | | | | |
| Root | _crew fills_ | | | | |
| Admin | _crew fills_ | | | | Confirm live Admin source first |
| Themes | _crew fills_ | | | | H1 Title Case is in this landing |
| Support | _crew fills_ | | | | |

## Design landing — detail

- TDD red first: 3 new scale.test.ts tests failed (defaults/AA/header
  tokens undefined), then green 12/12 after implementation.
- one-and-done.css: touch floor 36px -> 48px (`min-height:3rem`),
  `.btn` r10 -> r12 + 48px floor, `.btn-primary` 56px, `.card`
  r14 -> r16 + 24px on-scale padding, `--jh-space-*` tokens,
  `.kicker` DM Sans 12px sage (was 11px pale), gold borders/focus
  -> `--jh-gold-ink #7A5C00` (dark: `#D9B64A`).
- Contrast (computed): gold-ink on cream 6.00:1, dark ink on gold
  fill 6.59:1, slate #94A3B8 on dark 5.71–6.96:1, slate #475569 on
  white 7.58:1. `#94A3B8` does not occur in one-and-done.css; its
  story usages are dark-surface (pass) except one light border, fixed.
- Visual compare: `assets/` desktop/iPad/phone screenshots of the
  Foundations story after landing; before state is the prior live
  story (no Approved Defaults / Header sections, 36px story buttons).
  Named divergence: story buttons/cards are intentionally larger
  (48/56px, r12/r16) — that is the spec landing, not a regression.
- `npm run check:harness` PASS (docs/structure/tracking/tsc/lint/
  build-storybook) after fixing a pre-existing tsc break on main:
  Support stories still used renamed lane argTypes
  (laneNeedsBrian/laneNeedsUser -> laneAdminHelp/laneWaitingOnUser),
  landed as its own commit.
- Playwright `playwright/design-spec.spec.ts` 1/1 PASS (defaults +
  header standard visible). Unit 12/12. OpenSpec validate PASS.
- Screenshots: assets/after-{desktop,ipad,phone}.png, eyeballed
  desktop full-size: Approved Defaults + Header sections render
  clean, no overflow.
