# Design

Storybook first per house process (L4 Dec 30 23:10 EST skips the
mockup-approval stop for this change only). Direct story links
(published to design main):

- CRUD overview: https://design.jobhunter07.com/?path=/story/admin-stripe--products-crud-desktop
- Create form: https://design.jobhunter07.com/?path=/story/admin-stripe--create-product-form
- Change preview: https://design.jobhunter07.com/?path=/story/admin-stripe--edit-customer-preview
- Typed delete confirm: https://design.jobhunter07.com/?path=/story/admin-stripe--delete-customer-typed-confirm
- Typed refund amount: https://design.jobhunter07.com/?path=/story/admin-stripe--refund-typed-amount
- Gate off: https://design.jobhunter07.com/?path=/story/admin-stripe--write-gates-off
- Success / error: https://design.jobhunter07.com/?path=/story/admin-stripe--crud-success
  and https://design.jobhunter07.com/?path=/story/admin-stripe--crud-error
- Tax & shipping: https://design.jobhunter07.com/?path=/story/admin-stripe--tax-and-shipping-rates

Component contract (byte-identical design <-> admin trio):
props {data, state, initialSection, onRefresh, onSectionChange,
settings, writeGates, onMutate, simulate, initialCrud}.

- `writeGates` mirrors settings `stripe.admin.writes`
  {enabled, catalog, customers, billing, payments, refunds,
  disputes, payouts, webhooks, destructive, maxRefundCents,
  maxPayoutCents, typedConfirmationAboveCents}. Absent = all OFF.
  A write action is enabled only when enabled + its group gate +
  (destructive gate for destructive ops) are on; otherwise the
  button is disabled and the subsection banner names the reason.
- `onMutate(intent)` is Admin's wire to POST /admin/stripe/mutate
  with intent {resource, op, id, params, confirmation,
  idempotencyKey}. One UUID per intent, reused on retry, never
  regenerated for the same intent. Structured errors
  {code, message} render in the modal; 429 is surfaced, not
  auto-retried. Result may carry `once: {label, value}` for the
  webhook secret / checkout URL: shown once, copyable, never
  stored in component state beyond the open modal, never audited.
- `simulate` (Storybook/preview sample data only) applies the intent
  to local state via the pure `applySimulatedCrud` in
  stripeSection.js. Signed-out preview never calls mutation
  endpoints; production hostname refuses preview (Admin/worker).
- Flow per write: form (one thing at a time) -> change-preview
  (field-by-field before/after) -> confirm. Typed confirmation for
  destructive/money ops at tier R2+: type the verb (DELETE, REFUND,
  CANCEL, VOID, PAY, CAPTURE, SUBMIT, ACCEPT, EXPIRE, ARCHIVE,
  DEACTIVATE, DISABLE) and, for money ops, the exact amount.
  Server re-verifies typed confirmation for R2+ (worker contract).
- Honest API limits named in UI copy: prices, payment links and
  promotion codes cannot be deleted in Stripe (archive/deactivate
  instead); charges cannot be created (deprecated — create a
  payment intent); disputes cannot be created; payouts cannot be
  reversed outside Connect; payout creation only on manual-payout
  accounts; overview/balance/events are read-only by nature.
- Money is integer minor units; form money fields are dollars in,
  cents out (`params.amountCents` style field names carry the unit).
  Times epoch seconds shown ET. Sage #446B54 structure, burnt-orange
  #C75109 next-action/alerts, white cards, Title Case headings,
  sentence-case body, iPad-first, tables stack on phone, modal is a
  bottom sheet on phone, no horizontal overflow, 48px targets.
- Sample data only in Storybook/preview (example.com). No raw card
  fields anywhere: payment methods are list/detach only, payment
  intent confirm only with an already-attached payment method.
