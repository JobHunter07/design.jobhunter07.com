# Tasks

## 1. Make the repo a package

- [ ] 1.1 Rename the package to `@jobhunter07/design-system`, add `type: module`, the `exports` map, `files: ["dist"]`, and `peerDependencies` for React.
- [ ] 1.2 Add `vite.lib.config.ts` (library mode, CSS entry) and `tsconfig.build.json` (declarations only).
- [ ] 1.3 Add `build:lib` and make `check:harness` run it, so a broken library build fails the gate before a release.
- [ ] 1.4 Confirm the Storybook build still passes against the new sources.

## 2. Guard the boundary

- [ ] 2.1 Add an ESLint `no-restricted-globals` rule for `fetch` in `src/` and a check that no file imports an app package.
- [ ] 2.2 Add `scripts/check_package_boundary.py` to the gate: no `http`/`https` literals, no app data imports, no `localStorage`.
- [ ] 2.3 Prove it fails on a seeded violation, then remove the seed.

## 3. Phase 1 release (git tag)

- [ ] 3.1 Set version `1.0.0`, write `CHANGELOG.md` with the initial contents (tokens, fonts, base styles, components shipped).
- [ ] 3.2 `npm version 1.0.0` and push the tag; confirm `github:JobHunter07/design.jobhunter07.com#semver:^1` resolves in a scratch directory.
- [ ] 3.3 Record the release process in `docs/conventions/release.md`, including that the tag deploys the site at the same version.
- [ ] 3.4 Show the version in the deployed site (Storybook manager or a footer) and add a gate step that fails when it differs from `package.json`.

## 4. Adopt in bounty

- [ ] 4.1 Add the dependency, import the CSS entry once in `src/main.tsx`.
- [ ] 4.2 Replace `src/lib/theme.ts` with the package tokens; delete the copied `:root` block and the duplicated card CSS from `src/index.css`.
- [ ] 4.3 Replace `src/components/AuthCard.tsx` with the package component; keep the dialog and handlers in `App.tsx`.
- [ ] 4.4 `npm run check:harness`, then verify the sign-in dialog and the shell on the preview build; compare against a screenshot of the previous build.

## 5. Adopt in hunt

- [ ] 5.1 Same steps as bounty, in the seeker app's own idiom; the card becomes an import rather than a local component.
- [ ] 5.2 Verify the Work Profile wizard, the account page and the sign-in card in `npm run dev`, then the built preview.

## 6. Close the loop

- [ ] 6.1 Add a note to each app's `AGENTS.md`: shared design comes from the package; do not copy.
- [ ] 6.2 Add the drift check for the reverse direction — a token changed in the package must reach both apps, and a token changed in an app must fail its own gate.
- [ ] 6.3 Update `docs/decisions/0001-shared-design-system.md` from proposed to accepted, with the release tag.

## 7. Later — Phase 2, npm (blocked on the owner)

Owner, once: register the npm account and the `@jobhunter07` scope, create a
granular publish token, add it to this repo as `NPM_TOKEN`, and say go.

- [ ] 7.1 Confirm the token works from CI on a dry run (`npm publish --dry-run`).
- [ ] 7.2 Add `.github/workflows/publish.yml`: on a `v*` tag, `npm ci`, the gate, `npm run build:lib`, `npm publish --provenance --access public`.
- [ ] 7.3 Publish `1.x` and verify with `npm view @jobhunter07/design-system versions`.
- [ ] 7.4 Switch bounty to `^1.x` and refresh its lockfile; gate, deploy, verify the live bundle hash.
- [ ] 7.5 Switch hunt the same way, at its next release.
- [ ] 7.6 Keep the git-tag specifier documented as the fallback in `docs/conventions/release.md`.
- [ ] 7.7 Add a Dependabot entry for npm on both apps so upgrades arrive as PRs.
- [ ] 7.8 Record the move in `docs/decisions/` and mark the Phase 1 note in the design doc as superseded.
