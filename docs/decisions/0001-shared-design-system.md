# 0001 — One shared design system, published from this repo

Status: proposed (2026-12-06)

## Context

Three surfaces ship today — the seeker app (`hunt.jobhunter07.com`), the Talent
Hunter app (`bounty.jobhunter07.com`) and this Storybook site. The palette,
type, shell and component CSS were copied between them by hand. The copies have
already drifted: this repo's `src/design/tokens/theme.ts` still says
`primary #4E6D4F` / `secondary #F59E0B` while both apps ship the later greens
(`#2C4A3B`, `#152A1F`) with the gold family.

## Decision

This repo is the single source of truth for shared design. It publishes a
package that the apps import; the apps keep their own build, tooling and
deployment and depend on nothing else here.

## Consequences

- A token change happens once, here, and reaches the apps on a version bump.
- The apps gain an install-time dependency on a published artifact.
- Stories become the acceptance surface: a component without a story is not
  shipped.
- The stale token file must be reconciled with what the apps actually ship
  before anything is published.
