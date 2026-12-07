# Design

## Repo shape

This repo keeps one package and one site. No monorepo: a workspace would be a
second build system to maintain for one package.

```
package.json          name: @jobhunter07/design-system, exports map
src/design/tokens/    token source (see sync-design-with-hunt)
src/components/       components, one family per directory
src/styles/           tokens.css, fonts.css, base.css (built from tokens)
src/stories/          Storybook, unchanged
app/                  the Next shell for the deployed site
```

## Build

- `vite build --config vite.lib.config.ts` in library mode: ESM output plus the
  CSS entry. Vite 8 is already a dependency (Storybook uses it), so this adds no
  new toolchain.
- `tsc -p tsconfig.build.json --emitDeclarationOnly` for `.d.ts`. TypeScript is
  already pinned at 6.0.x.
- `npm run build:lib` produces `dist/` with `index.js`, `index.css`, `*.d.ts`.
  `dist/` stays out of git; a release publishes it.

Export map:

```json
{
  "name": "@jobhunter07/design-system",
  "type": "module",
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
    "./styles.css": "./dist/index.css",
    "./tokens": { "types": "./dist/tokens/index.d.ts", "import": "./dist/tokens/index.js" }
  },
  "peerDependencies": { "react": ">=18", "react-dom": ">=18" }
}
```

## How the apps get it

Two routes. The package is identical either way; only the specifier changes.

### Phase 1 — git tag (chosen now)

```json
"@jobhunter07/design-system": "github:JobHunter07/design.jobhunter07.com#semver:^1"
```

| | |
| --- | --- |
| Setup cost | none — no registry account, no token |
| Auth | none, because the repo is public |
| Install cost | slow: npm clones the repo and runs its `prepare` script, so it installs the repo's devDependencies and builds the library on every consumer install |
| Caching | worse than a tarball; CI does a fresh clone per install |
| Semver | real, but resolved by git tag at install time; ranges re-resolve on `npm install` |
| Audit | no advisories, no provenance, no `npm view` |
| Risk | the install executes build code from the repo. Acceptable for a repo you own; not for anything else |

### Phase 2 — public npm under the `@jobhunter07` scope (later, owner-led)

```json
"@jobhunter07/design-system": "^1.2.0"
```

| | |
| --- | --- |
| Setup cost | one npm account, one scope, one publish token in this repo's CI |
| Install cost | tarball, cached, no build step |
| Semver | standard, with provenance and advisories |
| Downside | the package is public; a private scope needs a paid plan |

The switch is one line in each app's `package.json` and one line here. Nothing
else changes, so starting with Phase 1 does not paint us into a corner.

## Phase 2: moving to npm

Phase 1 is the plan of record until the owner has an npm account. Phase 2 is
tracked here so it happens on purpose rather than drifting.

Owner does, once:

1. Create the npm account and the `@jobhunter07` scope (free for public
   packages).
2. Create a granular publish token limited to that scope, and add it to this
   repo as the `NPM_TOKEN` Actions secret.
3. Say go.

Then, in this repo:

4. Add `.github/workflows/publish.yml`: on a `v*` tag, `npm ci`, the gate,
   `npm run build:lib`, `npm publish --provenance --access public`.
5. Confirm `npm view @jobhunter07/design-system versions` lists the release.
6. Keep the git-tag install path documented as the fallback: a consumer that
   cannot reach the registry still has a working pin.

Then, in each app, one line and a lockfile refresh:

7. Replace `github:JobHunter07/design.jobhunter07.com#semver:^1` with
   `^1.2.0`, run `npm install`, commit the lockfile.
8. Run the app's gate and deploy; verify the live bundle hash as usual.

What Phase 2 changes for consumers: installs stop cloning and building (the
biggest cost of Phase 1 disappears), advisories and provenance appear, and
Dependabot can raise upgrade PRs. What it costs: a public package, and a token
that must be rotated.

Exit criteria for Phase 1: both apps install from the tag, and the release
process in `docs/conventions/release.md` is followed at least twice without
needing a fix.

## Release

One version covers both artifacts: the tag that publishes the package is the tag
that deploys the Storybook, so the site always documents the version an app has
installed (ADR 0002).

1. `npm version minor` — writes the version and creates the tag.
2. `npm run build:lib` and the gate.
3. `git push --follow-tags`.
4. Append the changelog entry: what changed, what broke, the migration.
5. The Pages deploy publishes Storybook from the same tag, and the gate asserts
   the site's reported version equals `package.json`'s.
6. Phase 1 consumers pick it up on their next `npm install`; Phase 2 consumers on
   the publish workflow.

A major bump is required when a prop is removed or renamed, a token is renamed,
or the CSS entry's import path changes.

## What must not leak in

No `fetch`, no backend URL, no app data, no router, no store. A component that
needs any of these takes it as a prop. The lint rule that enforces this: a
`no-restricted-globals` entry for `fetch` plus a check that `src/` imports
nothing from an app package.

## Order of work

`sync-design-with-hunt` lands first: the package must publish the palette the
apps actually ship, not the stale one. Then tokens, then the CSS entry, then one
component, then adoption in one app (bounty, because it is already TypeScript),
then hunt.
