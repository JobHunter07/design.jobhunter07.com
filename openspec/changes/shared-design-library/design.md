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

### Route A — git tag (chosen for the first release)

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

### Route B — public npm under the `@jobhunter07` scope (switch when the scope exists)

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
else changes, so starting with A does not paint us into a corner.

## Release

1. `npm version minor` — writes the version and creates the tag.
2. `npm run build:lib` and the gate.
3. `git push --follow-tags`.
4. Append the changelog entry: what changed, what broke, the migration.
5. Route A consumers pick it up on their next `npm install`; Route B consumers on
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
