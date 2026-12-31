# Spec Delta

## ADDED Requirements

### Requirement: Repeating Coupon Months
Creating a coupon with duration repeating SHALL show and require
Duration In Months (positive whole number) and send
`duration_in_months`; once/forever SHALL neither show nor send it.

#### Scenario: Repeating without months
- **WHEN** Brian picks Repeating and leaves months empty
- **THEN** the form names the error and sends nothing

### Requirement: Payment Row Actions By Status
Payments rows SHALL offer capture/cancel for requires_capture
payment intents, confirm/cancel for requires_confirmation or
requires_payment_method, cancel for requires_action, and charge
capture for uncaptured charges. Capture and confirm SHALL require
typed verb plus exact amount; cancel SHALL be a plain confirm.

#### Scenario: Capture an authorized payment
- **WHEN** Brian clicks Capture on a requires_capture row and
  types CAPTURE and the exact amount
- **THEN** one `paymentIntents.capture` intent is sent

### Requirement: Explicit Checkout Success URL
Create Checkout Session SHALL show an editable Success URL
prefilled from `settings.stripe.admin.checkoutSuccessUrl`
(default https://bounty.jobhunter07.com/), validate https, and
send it as `success_url`, never a silent root homepage.

#### Scenario: Settings flip
- **WHEN** the settings value changes to another https URL
- **THEN** the form prefills the new value with no code change

### Requirement: Multi-Item Subscription Edit
Edit Subscription SHALL list every item with add/remove and
per-item price/quantity, require at least one live item, and send
an `items` array (deletions by id). Single-item subscriptions and
legacy single-item params SHALL keep working.

#### Scenario: Remove one of two items
- **WHEN** Brian removes the second item and saves
- **THEN** the intent carries both items, the second deleted
