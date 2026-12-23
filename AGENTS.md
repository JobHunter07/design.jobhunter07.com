# AGENTS.md

## Project Overview

- Name: `jobhunter07-design` (design.jobhunter07.com).
- Purpose: the shared design system for every JobHunter07 app — tokens, type,
  components and the rules that keep them consistent. Storybook is the deployed
  artifact (GitHub Pages, `design.jobhunter07.com`); the Next app is a thin
  shell around it.
- Consumers: the seeker app (`JobHunter07/hunt`), the Talent Hunter app
  (`JobHunter07/bounty`), the marketing site and future apps. Each app stays
  self-contained with its own tooling and imports only what it needs from here.
- Stack: Next 16, React 19, TypeScript in strict mode, Tailwind 4, Storybook 10
  (`@storybook/nextjs-vite`), Vitest 5 (browser mode, Playwright), Playwright
  for visual checks.

## Commands

```bash
npm ci                  # reproducible install; CI and fresh clones should use this
npm run dev             # Next app on :3000
npm run storybook       # Storybook on :6006
npm run check:harness   # the completion gate: docs, structure, types, lint, Storybook build
```

Focused checks:

```bash
npm run check:docs       # local paths referenced by AGENTS.md/README.md/docs/ exist
npm run check:structure  # no temp_/_new/_old/_backup/_fix/.bak files outside ignored dirs
npx tsc --noEmit
npm run lint
npx vitest run
npx playwright test
npm run build-storybook
```

**Normal completion gate:** `npm run check:harness`. It must pass before you
report work complete. If it cannot run (say exactly which command failed and
why).

## Rules

- **This repo is the single source of truth for shared design.** Palette,
  type scale, spacing, radii, shadows, icon set, component contracts and their
  docs live here. An app never invents its own copy of a shared token; it
  imports from the package.
- **No runtime network calls.** Fonts are self-hosted, icons are a vendored
  subset. No analytics/third-party script, ever: design is internal, and
  Clarity + GA4 in the Storybook head files (Dec 21, 2026 L4) counted every
  story iframe and Playwright run as a visitor in the shared Clarity project
  (193 "live users", Dec 22, 2026). Removed Dec 22, 2026 (design#9);
  `scripts/check_no_tracking.py` in the harness keeps it out. Real sites keep
  their own tracking in their own repos.
- **Pinned dependencies are pinned on purpose.** TypeScript stays on 6.0.x:
  TypeScript 7 makes `typescript-eslint` (pulled in by `eslint-config-next`)
  throw at config load, which kills all linting while `tsc` itself still works,
  so the failure looks like an ESLint bug. `@types/node` stays on 24 to match
  the Node runtime. Do not bump either without proving the gate.
- **ESLint must ignore `storybook-static/`** — the default ignores miss it.
- **Storybook 10** moved preview hooks to `storybook/preview-api`; preview
  hooks must be called in the story render body, never in `docs.page` or a
  child component. Only `npx vitest run` catches that mistake;
  `build-storybook` passes either way.
- **Playwright visual baselines are per-platform.** CI is Ubuntu; a win32-only
  baseline silently "passes" by writing a new snapshot.
- **Pages must stay on Source = "GitHub Actions".** On "Deploy from a branch",
  GitHub Jekyll-builds `README.md` and races the deploy, so the site serves the
  README with 404s for every Storybook asset while the workflow reports
  success. See `docs/DEPLOYMENT.md`.
- Do not commit `node_modules/`, `.next/`, `storybook-static/`, `test-results/`
  or `playwright-report/`.

## Directory And Architecture Rules

- `src/design/tokens/` — the token source. `theme.ts` is consumed by the apps
  through the package; a raw hex value in a component is a bug.
- `src/design/<product>/` — page-level compositions (shell, nav, hero) that
  show the system in use.
- `src/components/<family>/` — components, one family per directory, each with
  an `index.ts` barrel.
- `src/stories/` — Storybook stories. A component without a story is not
  shipped: the story is its documentation and its regression check.
- `app/` — the Next shell that hosts the deployed site.
- `.storybook/` — Storybook config, including the inlined font faces.
- `docs/` — decisions, conventions, deployment. `docs/AGENTS_README.md`
  describes the design→implement→review pipeline and is kept current.

## Knowledge Store

Read these before architectural, domain, workflow or integration changes:

- `docs/decisions/` — accepted decisions (ADRs).
- `docs/conventions/` — project-specific style and workflow rules.
- `docs/DEPLOYMENT.md` — the Pages deployment contract.

Add or update durable docs when behaviour, architecture, commands, schema or
known failures change. If a non-trivial change updates none of them, explain
why in the final report.

## OpenSpec Workflow

OpenSpec is initialized project-scoped: skills live in `.agents/skills/`,
config in `openspec/config.yaml`, specs in `openspec/specs/`, changes in
`openspec/changes/`.

- Use `/openspec-propose` before non-trivial features or behaviour changes, and
  `/openspec-apply-change` to implement an approved change.
- **Shared design decisions are specified here, once.** The app repos link to
  these specs for context rather than restating them.
- `npx openspec validate --all` must pass when you add or edit specs.

## Lever Skills

`github/lever` is installed per-repo: skills live in `.github/skills/`, with
support files in `.github/docs/`, `.github/templates/`, `.github/config/` and
`.github/automations/`. Use `/lever <verb>` and read
`.github/skills/lever/SKILL.md` first. Treat vendored lever files as upstream:
update by re-copying from `github/lever`, never by editing in place. Do not use
lever to push, merge or schedule anything without explicit approval.

## Commit And PR Rules

- Rapid dev mode (2026-12-02): the owner prefers direct commits to `main` over
  PRs. Land verified changes directly, keep commits focused, run the gate first.
- Clear imperative subject; conventional prefixes (`feat:`, `fix:`, `docs:`,
  `chore:`) are fine if used consistently.
- Inspect `git status` and the staged diff before committing.
- Summarize changed files, checks run, assumptions and remaining risks.

## Completion Criteria

- Run `npm run check:harness`.
- For behaviour changes, state what you exercised (story, screen, or test).
- Update docs when behaviour, architecture, commands or known failures changed.
- Confirm no temporary files or generated artifacts were added to git.
