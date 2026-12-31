# Test Results

Dec 30, 2026, design Storybook CRUD v2 (L4: mockup-approval stop
skipped for this change; production deploy still held by Brian).

## TDD

- Tests written first, first run RED: 9 failed / 9 passed (18) —
  CRUD exports, tax/shipping sample rows and 14th subsection missing.
- After implementation: `npx vitest run --project unit
  src/components/stripe/stripe-section.test.ts` → 18/18 passed.
  Covers ops catalog (18 resources, contract tiers), API-impossible
  actions absent + named, gates default OFF + reasons + caps,
  form validation, change-preview, typed verb/amount matching,
  simulated CRUD purity + once-only secret/URL never in data,
  tax/shipping sample rows, cut-term + ligature absence.

## Gates

- `npx tsc --noEmit` PASS. Targeted eslint on stripe + stories PASS.
- `npm run build-storybook` PASS; index.json has 48 admin-stripe
  stories (24 v1 kept + 24 CRUD).
- `npm run check:harness` PASS (docs, structure, tracking,
  flipcard, tsc, lint, build-storybook).

## Visual compare (assets/, 16 full-page shots)

Playwright Chromium against built storybook-static: products CRUD,
create-product form, edit-customer preview, delete-customer typed
confirm, refund typed verb+amount, write-gates-off, CRUD error,
webhook secret once, tax & shipping, connection gates at
1440x900 light; subscriptions CRUD + cancel confirm at 1180x820
(iPad); invoices CRUD + pay-invoice confirm at 390x844 (phone,
modal sheet, stacked cards); tax/shipping dark desktop;
customers CRUD phone dark.
Automated: every shot scrollWidth == innerWidth (no horizontal
overflow); all 48 admin-stripe stories rendered at 1180x820,
48/48 OK, no overflow.
Eyeballed products, refund confirm, gates-off, phone pay confirm,
phone dark customers. Defects found + fixed: table header wrap
(nowrap), dark sage button contrast, ID wrapping.

## Live verification

Pushed to design main in single-purpose commits (spec, tests,
code, docs/assets). Live design.jobhunter07.com index.json checked
for the new story ids after Pages deploy; see coordinator report
for commit SHAs and the live check result.

## Named gaps

- Signed-in Admin journeys are Brian's iPad check once Admin wires
  onMutate + gates (preview STOP, deploy held).
- No live Stripe mutation was made or tested from this design;
  simulated sample CRUD only.
