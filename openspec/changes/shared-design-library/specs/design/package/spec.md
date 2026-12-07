# Spec Delta

## Purpose

The published design artifact: what a consumer can import, what it can rely on
across versions, and what the package refuses to contain.

## ADDED Requirements

### Requirement: One package, two entry points

The package SHALL expose a JavaScript entry point with typed components and
tokens, and a CSS entry point carrying the tokens, fonts and base styles. Both
SHALL come from the same sources Storybook renders.

#### Scenario: An app imports a component

- **WHEN** an app imports a component from the package
- **THEN** the component renders with the design system's styles without the app
  importing any stylesheet of its own, or with exactly one documented import

#### Scenario: An app imports only tokens

- **WHEN** an app needs the palette in its own theme builder
- **THEN** the token objects are importable without pulling in components

### Requirement: Peer dependencies, not bundled ones

React and any UI framework the package builds on SHALL be peer dependencies with
a declared range. The package SHALL NOT ship a second copy of them.

#### Scenario: An app installs the package

- **WHEN** the app already has React
- **THEN** the install adds no duplicate React, and a mismatched major version
  is reported by the package manager rather than failing at runtime

### Requirement: Nothing app-specific inside

The package SHALL NOT contain app data, network calls, routing, state
management, analytics, or a backend URL.

#### Scenario: A component needs data

- **WHEN** a component requires data to render
- **THEN** the data arrives through props, and the package contains no fetch

### Requirement: Semver with a human-readable changelog

Every published version SHALL follow semver, and every release SHALL record what
changed, what broke and the migration for a breaking change.

#### Scenario: A token value changes

- **WHEN** a palette value changes without renaming anything
- **THEN** the release is a minor or patch, and the changelog names the token

#### Scenario: A prop is removed

- **WHEN** a component's prop is removed or renamed
- **THEN** the release is a major, and the changelog shows the before and after

### Requirement: The site and the package share one version

The published Storybook SHALL report the same version as the package built from
the same commit.

#### Scenario: An app installs 1.2.0 and opens the site

- **WHEN** a consumer reads the version shown by the deployed Storybook
- **THEN** it equals the version in the consumer's lockfile, and a mismatch fails
  the release gate

### Requirement: The distribution channel is an implementation detail

Where the artifact is served from — a git tag today, a registry later — SHALL NOT
change what a consumer imports, which files exist inside the package, or how
versions are compared.

#### Scenario: The package moves to a registry

- **WHEN** the same version is consumed by git tag and by registry
- **THEN** the files, entry points and types are identical, and the consumer's
  only change is the dependency specifier

### Requirement: Reproducible, offline build

The package build SHALL be reproducible from a clean clone with `npm ci`, and
SHALL make no network request at build or run time.

#### Scenario: CI builds the package

- **WHEN** CI runs the release workflow from a clean checkout
- **THEN** the build succeeds with only the committed lockfile, and the output is
  byte-identical to a local build of the same commit
