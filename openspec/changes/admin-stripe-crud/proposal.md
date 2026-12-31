# Admin Stripe CRUD v2 — Storybook Design

Brian, Dec 30 2026: hold the production deploy, add full CRUD first,
re-approval at Storybook + preview. L4 override Dec 30 23:10 EST:
skip the mockup-approval stop for this change only; still publish
Storybook with visual evidence, coordinator merges/deploys after.
Guardrails unchanged: no live mutations, sample data simulated CRUD
only in Storybook/preview, write gates default OFF.

## What Changes

- Extend the shared component trio `src/components/stripe/`
  (StripeSection.jsx, stripeSection.js, stripe-section.css,
  StripeSection.d.ts, barrel) with CRUD for every subsection in the
  shared contract (`contract-crud.md`): row actions, create/edit
  forms, change-preview before save, confirm modals (typed verb
  and/or amount for destructive/money ops), success/error states,
  gate-off state, honest API-impossible-delete copy.
- New subsection: Tax & Shipping Rates (create/edit/archive).
  Billing Portal configuration edit lives in Connection & Settings.
- Simulated local-state CRUD in stories (`simulate`); in Admin the
  same trio calls `onMutate(intent)` which the Admin worker wires to
  POST /admin/stripe/mutate behind requireAdmin. The component never
  fetches and never sees a secret; webhook secret / checkout URL are
  shown once from the mutation result and never stored.
- Write gates `stripe.admin.writes` default OFF in code; UI shows
  gate state honestly and disables write actions with the reason.
- Stories `Admin/Stripe`: existing read-only stories kept, plus CRUD
  states at desktop/iPad/phone, light/dark, key forms and typed
  confirms, gate-off, success, error, secret-once and URL-once.

## Out Of Scope

- Backend mutation endpoint, audit table, settings gates wiring and
  Admin wiring live in hunt/admin repos (follow-up PRs, STOP at
  preview for Brian re-approval; production deploy held).
- MCP mutation tools: documented follow-up (admin scope).
- Reconciliation founding-member link/unlink: read-only alerts plus
  refresh/re-sync only, until a clean D1 pattern is proven.
- No live Stripe mutations for testing, ever, from this design.
