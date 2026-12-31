# Design

- Trio stays plain JS/JSX/CSS, byte-identical design <-> Admin.
  Admin CSS also regains the 7 design-only lines it had lost
  (table header nowrap, id wrap, dark sage button), so the trio is
  identical again.
- Pure logic in `stripeSection.js`: `visibleFields` (showWhen),
  `paymentActionsFor(row)`, `isHttpsUrl`; `defaultValues` gains a
  settings argument for `defaultFromSettings` fields and seeds
  subscription `items`; `paramsFromValues`/`changePreview`/
  `validateCrudForm` understand visible fields and `items`.
- Sample data gains a `requires_confirmation` payment intent, an
  uncaptured charge row, and a two-item subscription so every new
  action is reviewable in Storybook/preview.
- Admin `stripeCrud.js` translation only: `duration_in_months`
  (repeating only), `success_url` (form value, else the settings
  default, never root), subscription `items` mapping with
  id/deleted plus legacy single-item fallback.
- Settings: `stripe.admin.checkoutSuccessUrl` in pricing.jsonc +
  schema (brianOnly, https pattern, order 60) + README counts
  (pricing 68 -> 69 leaves, total 688 -> 689); consumer
  `stripeAdminSettings` sanitizes to https or the default
  (flip-tested). Trio `DEFAULT_SETTINGS` mirrors the default so
  Storybook/preview prefill identically.
- One thing at a time, Title Case, sage/burnt-orange, iPad-first;
  item rows stack on phone. No cut-term wording in Admin.
