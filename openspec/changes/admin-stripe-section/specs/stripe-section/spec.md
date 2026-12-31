# Stripe Section Specification

## ADDED Requirements

### Requirement: Read-only Stripe section design
The design system SHALL provide an Admin Stripe section covering
overview, checkout sessions, payments, subscriptions, customers,
products/prices/payment links, coupons, invoices, payouts, disputes
and refunds, events and webhooks, reconciliation, and connection
settings, one subsection at a time, with no write actions.

#### Scenario: Brian opens Checkout Sessions
- **WHEN** Brian selects Checkout Sessions
- **THEN** opened, complete, and paid sessions are distinguishable with
  status, amount, expiry, customer, product, and a direct Stripe link

### Requirement: Honest states
The section SHALL render loading, error, not-connected, and honest
empty states, and sample data SHALL appear only in Storybook and the
non-production Admin preview route.

#### Scenario: No sale yet
- **WHEN** Stripe reports zero paid checkouts
- **THEN** the overview shows the opened-to-paid funnel with zero paid,
  never sample revenue
