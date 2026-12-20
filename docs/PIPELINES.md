# Pipelines — Mock -> Storybook -> OpenSpec -> TDD -> Compare -> Deploy

Brian's process (2026-12-19): an approved mock goes into Storybook first,
the OpenSpec design references the Storybook design, TDD tests are written
from the mock, the build is compared against Storybook with live
screenshots, and deploy happens only if it matches. This repo is the
Storybook home, so its pipeline is the reference implementation.

## Workflows in this repo

| Workflow | Trigger | What it does |
|---|---|---|
| `.github/workflows/pipeline-gate.yml` | PR, push to `main`, manual | Lint, Storybook build, Playwright visual-compare tests; uploads `playwright-report/` + `test-results/` as evidence artifacts. |
| `.github/workflows/deploy-storybook.yml` | Push to `main`, manual | Same gate job first (`needs: gate`), then the existing GitHub Pages deploy + live smoke test. A red gate blocks the deploy; the deploy steps themselves are unchanged. |
| `.github/workflows/verify-pages-config.yml` | PR, push, manual | Guards Pages `build_type: workflow` (see `docs/DEPLOYMENT.md`). |

## Visual compare rules

- Snapshots live in `playwright/*-snapshots/` and are committed.
- A visual diff is a failed gate, not a nuisance: either the build drifted
  from the approved mock (fix the build) or Brian approved a new mock
  (update Storybook first, then refresh snapshots with
  `npx playwright test --update-snapshots` and say so in the commit).
- Alignment is measured in real pixels from the live render, never eyeballed.

## Staged rollout to the other repos

`admin`, `blog`, and `e2e` each carry the same-named
`.github/workflows/pipeline-gate.yml` + `docs/PIPELINES.md`, staged:
the gate runs on PR/push/manual, but **no deploy job is enabled there yet**
and existing deploys (Cloudflare Pages auto-deploy) are untouched.
Promotion order per repo, once Brian approves:

1. Gate green on `main` for several real pushes.
2. Brian adds the named secrets (names only — never commit values):
   `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (Pages/Workers deploy),
   and for `e2e` any `E2E_BASE_URL_*` overrides the suite needs.
3. Turn off Pages auto-deploy for that project, add the deploy job with
   `needs: gate`, and run the live E2E check after the first gated deploy.

Until step 3, a red gate is a signal, not a deploy blocker, outside this
repo. Inside this repo the gate already blocks the Storybook deploy.
