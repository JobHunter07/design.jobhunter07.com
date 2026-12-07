# Spec Delta

## Purpose

How an app takes the shared design without giving up being self-contained, and
what keeps the two from drifting apart again.

## ADDED Requirements

### Requirement: Apps depend, they do not copy

An app SHALL import shared design from the package. An app SHALL NOT keep a
local copy of a shared token, font, icon payload or component.

#### Scenario: A shared component is needed in an app

- **WHEN** the app needs the sign-in card
- **THEN** it imports the card and supplies behaviour through props, and no
  local copy of the card exists in the app

#### Scenario: Someone copies a file "just for now"

- **WHEN** a shared component's source appears in an app repo
- **THEN** review rejects it, and the fix is to add the missing prop to the
  package instead

### Requirement: Each app keeps its own tooling

An app SHALL keep its own build, type-check, harness, deployment and release
cadence. Depending on the package SHALL NOT pull this repo's tooling, config or
workflows into the app.

#### Scenario: An app upgrades the package

- **WHEN** the app bumps the version range
- **THEN** only the package changes; the app's scripts, CI and deploy are
  untouched

### Requirement: Adoption is visible and reversible

Adopting the package SHALL be one commit per app that removes the local copies
and adds the dependency, and reverting it SHALL restore the previous state
without data loss.

#### Scenario: Adoption goes wrong

- **WHEN** the app's gate fails after adoption
- **THEN** reverting the adoption commit restores the app to its prior state,
  because no persisted data format changed
