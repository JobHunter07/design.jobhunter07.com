## ADDED Requirements

### Requirement: Brian-approved design defaults
The design system SHALL use button radius 12px (pill for chips/avatars
only), card radius 16px, DM Sans 12px kickers (no mono kickers), Title
Case H1 on every site including Themes, and Material Symbols Rounded
as the one icon family.

#### Scenario: Foundations story renders the defaults
- **WHEN** Brian opens Foundations/Design Specification
- **THEN** the Approved Defaults section shows r12 buttons, r16 cards,
  DM Sans kickers, Themes H1 Title Case and Material Symbols Rounded,
  rendered from scale.ts tokens

### Requirement: Touch floor and AA tokens in shared story CSS
Shared one-and-done CSS SHALL enforce a 48px minimum touch target
(56px primary), spacing from the one scale, and AA color tokens:
gold fill-only with dark ink, `--jh-gold-ink` for gold text and
essential boundaries, slate `#94A3B8` on dark surfaces only and
`#475569` on light.

#### Scenario: Story button target size
- **WHEN** a One-and-Done story renders a button
- **THEN** its minimum height is 48px (56px for primary) and its
  radius is 12px

### Requirement: Header and logo standard
Every site SHALL use the same lockup: compass in a dark square
(40px mark, 12px radius) + wordmark + site subline at 12px minimum,
48px nav targets, one footer treatment.

#### Scenario: Header standard story
- **WHEN** Brian opens the Foundations story
- **THEN** the Header And Logo Standard section shows the lockup and
  the 48px nav-target rule
