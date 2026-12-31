# Test Results — Admin Stripe CRUD Gaps (Dec 31, 2026)

## Red first
New admin tests (gap1–gap4 in `src/stripeCrud.test.mjs`) failed
before implementation: `SyntaxError: ... does not provide an
export named 'paymentActionsFor'` (1 fail, 0 pass). Baseline before
changes: admin `npm test` 69/71 (2 pre-existing parkedReview
failures), stripe targeted 17/17, settings check PASS.

## Green
- Admin targeted: `node --test src/stripeCrud.test.mjs
  src/stripeView.test.mjs` — 21/21 pass (15 stripeCrud incl. gap1–4).
- Admin full: `npm test` 73/75 — same 2 pre-existing parkedReview
  failures (`tabs: four equal...`, `drawer source: sticky...`),
  unrelated to Stripe. `npm run build` OK; `npm run check`
  275/275. `node scripts/check_settings.mjs` PASS (14 files;
  pricing 69 leaves, total 689).
- Design: `npx vitest run --project unit` 41/41 (stripe file
  22/22 incl. 4 new gap tests); `npx tsc --noEmit` clean;
  `npm run lint` 0 errors (10 pre-existing img warnings);
  check:docs/structure/tracking/flipcard pass;
  `npm run build-storybook` OK. Full `check:harness` not run
  end-to-end (its parts above were run individually).
- OpenSpec: `openspec validate admin-stripe-crud-gaps` valid in
  both repos. `validate --all` has pre-existing failures in other
  changes (design 8/16, admin 7/40) — not this change.

## Journey (simulated, Storybook build, Playwright click-through)
- Payments row actions present: Capture, Confirm, Cancel,
  Capture Charge. Capture -> Preview -> typed CAPTURE + 50.00 ->
  simulated success. All true.
- Coupon form: months hidden when Once, shown when Repeating.
- Multi-item edit: Add Item creates Item 3; Remove Item marks
  "Removing price_sample_01 on save" with Undo.

## Visual compare
12 screenshots in `shots/` (copied to change `assets/`):
coupon repeating desktop/iPad, payments actions desktop, capture
typed-confirm desktop, confirm form iPad, cancel plain-confirm
phone, capture charge desktop, checkout success URL desktop +
phone dark, multi-item iPad + phone dark + preview desktop.
Reviewed: months field, success URL prefill, item rows and typed
confirm render as designed; no overflow at phone width; dark
modal readable. No divergences left unfixed. Signed-in iPad and
live Stripe remain Brian/parent checks — not claimed.
