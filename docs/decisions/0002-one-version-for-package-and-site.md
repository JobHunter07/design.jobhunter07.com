# 0002 — One version for the package and the site

Status: accepted (2026-12-06)

## Context

This repo produces two things: the package the apps install, and the Storybook
site at `design.jobhunter07.com`. They could be versioned separately, which is
the usual argument for splitting the repo into a workspace.

## Decision

One version, one tag. `v1.2.0` means the package at 1.2.0 and the Storybook that
documents 1.2.0. A release tag does both.

## Consequences

- "The docs for what I installed" is literally true: open the site, and you are
  reading the version in the app's lockfile.
- A doc-only change that ships no component still needs a tag if the site must
  show it, so site-only changes ride the next release rather than deploying
  ahead of the package.
- No workspace split is needed to reconcile two version streams, because there
  is only one.
- If a site-only fix must go out immediately, it ships under the current version
  and the changelog says so; it never becomes a second version number.
