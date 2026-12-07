# Spec Delta

## Purpose

The palette, type scale and spatial scale every JobHunter07 surface renders
with, defined once so that a change reaches every app through a version bump
instead of a copy-paste round.

## ADDED Requirements

### Requirement: One token source

Every colour, font family, font size, spacing step, radius and shadow used by a
shared component SHALL come from the token module. A literal colour value in a
component is a defect, not a style choice.

#### Scenario: A component hard-codes a colour

- **WHEN** a shared component contains a literal hex or `rgb()` value
- **THEN** the harness fails and names the file and the value

#### Scenario: A token changes

- **WHEN** a palette value changes in the token module
- **THEN** every consumer of that token renders the new value without any other
  edit

### Requirement: The token module matches the shipped apps

The token module SHALL carry the values the seeker app ships at the baseline
commit, and SHALL be compared against them by a check that runs in the gate.

#### Scenario: The app changes a colour and this repo does not

- **WHEN** the seeker app's token block differs from this repo's token module
- **THEN** the drift check fails with the differing token names and both values

#### Scenario: A deliberate divergence

- **WHEN** a token is intentionally different in one app
- **THEN** the difference is recorded in a decision record and excluded from the
  drift check by name, never by loosening the check itself

### Requirement: Semantic names over raw scales

Tokens exposed to components SHALL be semantic (`surface`, `text`, `muted`,
`primary`, `accent`, `danger`, `line`) and map onto the raw scale. A component
SHALL NOT read a numbered scale step directly.

#### Scenario: A component needs a background

- **WHEN** a component needs a surface colour
- **THEN** it reads the semantic token, so a palette change does not require
  editing the component
