# Admin Stripe CRUD Gaps — Coupon Months, Payment Actions, Checkout Success URL, Multi-Item Subscriptions

Brian L4, Dec 31 2026. Admin Stripe full CRUD is live; four UI gaps
remain where the backend ops already exist but the form/row actions
cannot express them. This change closes the UI side in the shared
trio (design Storybook + Admin, byte-identical), Admin translation
and settings. No live Stripe mutations in testing; parent
integrates, pushes and deploys.

## What

1. Coupons `duration=repeating`: Duration In Months field shown and
   required only when repeating, positive whole number, sent as
   `duration_in_months`; never sent for once/forever.
2. Payments row actions by status/object: PaymentIntent capture
   (`paymentIntents.capture`), confirm with saved method
   (`paymentIntents.confirm`) and cancel (`paymentIntents.cancel`);
   Charge capture (`charges.capture`) for uncaptured charge rows.
   Capture/confirm are money-moving: typed verb + exact amount.
   Cancel collects no money: plain confirm (backend verb still
   supplied by Admin translation). Edit targets the row's object
   (`paymentIntents.updateMetadata` vs `charges.update`).
3. Checkout session create: explicit editable Success URL field,
   prefilled from new settings `stripe.admin.checkoutSuccessUrl`
   (default `https://bounty.jobhunter07.com/` — Founding checkout
   is the Talent Hunter side; seekers are free forever), https
   validation, sent as `success_url`. No silent root homepage.
4. Subscription update: edit all items (add/remove item, per-item
   price/quantity, deletions by item id), sending an `items`
   array. Single-item rows seed one editable item; legacy
   priceId/quantity translation still works.

Storybook stories cover each new state (desktop/iPad/phone/dark
where the pattern exists); preview `#stripe-preview` simulated
CRUD handles every new op on sample data.

## Out of scope

- Backend Worker allowlist changes (parent/backend lane verifies
  `duration_in_months`, `success_url`, subscription `items` with
  id/deleted, and the four payment ops are allowlisted).
- No push, no deploy, no live mutations in this lane.
- Write gates, caps and typed threshold unchanged (ON, 10000).
