# Admin Stripe Section — Storybook Design

Brian, Dec 30 2026: "add a new section to admin stripe and within that
section include sessions, add what ever sections missing that you think
will be useful." He could not see an opened checkout in the Stripe
Dashboard UI; the sessions list is API-only in practice.

## What Changes

- New shared component trio `src/components/stripe/` (StripeSection.jsx,
  stripeSection.js, stripe-section.css, .d.ts, barrel): plain JSX+CSS,
  no MUI, byte-identical copy ships in JobHunter07/admin.
- 13 subsections, one at a time: Overview, Checkout Sessions, Payments,
  Subscriptions, Customers, Products Prices & Payment Links, Coupons &
  Promotion Codes, Invoices, Payouts, Disputes & Refunds, Events &
  Webhooks, Reconciliation, Connection & Settings.
- Stories `Admin/Stripe` (24): every subsection, desktop/iPad/phone,
  light/dark, empty honest-zero, not-connected, loading, error,
  first-sale, past-due + dispute. Sample data only, example.com.

## Out Of Scope

- No Stripe write actions anywhere (refunds/cancels stay in Stripe).
- Backend endpoint and Admin wiring live in hunt/admin repos
  (admin-stripe-readonly, admin-stripe-section changes there).
- MCP Stripe tools are a documented follow-up (needs an admin scope).
