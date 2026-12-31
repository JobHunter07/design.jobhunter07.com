# Stripe Section Specification

## ADDED Requirements

### Requirement: Stripe CRUD design with gates and typed confirms
The design system SHALL provide create, edit and row actions for
every Stripe subsection in the CRUD contract (products, prices,
payment links, coupons, promotion codes, customers and payment
methods, subscriptions, invoices, checkout sessions, payment
intents, charges, refunds, disputes, payouts, webhook endpoints,
tax rates, shipping rates, billing portal configuration), each
flowing form -> change-preview -> confirm, with typed verb and/or
amount confirmation for destructive and money operations, and
success and error states.

#### Scenario: Brian refunds a payment
- **WHEN** Brian opens Refund on a succeeded payment, enters an
  amount, and reaches the confirm step
- **THEN** the preview names the amount and customer, and the
  confirm button stays disabled until he types REFUND and the
  exact amount

#### Scenario: Write gates are off
- **WHEN** the stripe.admin.writes gates are off (the default)
- **THEN** every write action is disabled, the subsection banner
  says writes are off in settings, and read-only views still work

### Requirement: Honest API limits
The section SHALL name Stripe API limits in UI copy instead of
offering impossible actions: prices, payment links and promotion
codes cannot be deleted; charges and disputes cannot be created;
payouts cannot be reversed outside Connect; overview, balance and
events are read-only by nature.

#### Scenario: Brian looks for price delete
- **WHEN** Brian views a price row
- **THEN** he sees Archive and Clone actions plus copy stating
  prices cannot be deleted in Stripe

### Requirement: Simulated CRUD only in Storybook and preview
Storybook and signed-out preview SHALL simulate CRUD against
sample local state only and SHALL never call mutation endpoints
or touch live Stripe data. Webhook secrets and checkout URLs
SHALL be shown once from a mutation result and never stored.

#### Scenario: Brian creates a webhook endpoint in Storybook
- **WHEN** the simulated create succeeds
- **THEN** a sample secret is shown once with copy stating it will
  not be shown again and is never stored
