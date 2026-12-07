# Spec Delta

## Purpose

The shared components — their props, states and accessibility requirements —
so that the seeker app, the Talent Hunter app and any future surface render the
same control from the same contract.

## ADDED Requirements

### Requirement: A component ships with its story

A shared component SHALL have a Storybook story that renders every state it
supports. A component without a story is not part of the system.

#### Scenario: A new component is added

- **WHEN** a component is exported from the package
- **THEN** a story exists that renders its default, disabled, error and
  loading states where the component supports them

### Requirement: Presentational components stay presentational

A shared component SHALL receive behaviour through props and SHALL NOT call a
backend, read local storage, or import an app's data module.

#### Scenario: The sign-in card is rendered in the Talent Hunter app

- **WHEN** the app renders the card
- **THEN** the app supplies the submit handler and owns the network call, and
  the card reports state through its props only

### Requirement: Accessible by default

Every shared interactive control SHALL be reachable and operable by keyboard,
SHALL expose its accessible name, and SHALL convey state through more than
colour alone.

#### Scenario: A disabled action

- **WHEN** an action cannot run yet, such as Google sign-in before it is set up
- **THEN** the control is disabled, its reason is stated in text, and the reason
  is associated with the control for assistive technology

#### Scenario: A form field error

- **WHEN** a field fails validation
- **THEN** the message is announced, not only coloured
