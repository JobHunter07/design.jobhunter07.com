# JobHunter07 Design System — Source Of Truth
Canonical tokens: `src/design/tokens/theme.ts`. Storybook: design.jobhunter07.com.
Sections: Foundations · Shared Components · Root · Hunt · Bounty · Blog · Admin.
## Canonical palette
Deep Sage #1E3A2C · Sage #446B54 · Sage Dark #2C4A3B · Burnt Orange #E86A2C · Clay #B96A32 (Hunt/Bounty buttons) · Gold #E9B44C · Cream #F7F1E3 · Ink #22301F.
Type: Georgia/DM Serif Display headings (Title Case), DM Sans body (sentence case).
## Live audit 2026-12-20 (QA #23)
- Root: sage family + clay #B96A32 + gold #C9932B — on standard.
- Hunt: sage/cream/clay on standard; DRIFT stray blue #1D4ED8 (4 uses in CSS) — fix live in Hunt repo, not done here.
- Bounty: sage #446B54 + clay — on standard.
- Blog: orange #E4572E vs canonical #E86A2C — minor drift, align when blog CSS next touched.
- Admin: dark slate + neon accents is the internal data-surface variant; deep sage #1E3A2C present. Keep, documented as Admin variant.
- Storybook itself previously: amber #F59E0B secondary + default blue/purple sidebar — fixed QA #23.

## Storybook MCP (for AI agents)
Official `@storybook/addon-mcp` (10.6.11, matching Storybook 10.6.11) is registered in `.storybook/main.ts`.
The MCP server runs inside the Storybook dev server — it is NOT part of the static build at design.jobhunter07.com.
Start it: `npm run storybook` then agents connect to `http://localhost:6006/mcp`
(project config committed as `.mcp.json`, server name `jobhunter07-storybook`;
or `npx mcp-add --type http --url "http://localhost:6006/mcp" --scope project`).
Tools: stories-preview, stories-changed, stories-find-by-component, docs-list/docs-show (components manifest), test-run.
Docs: https://storybook.js.org/docs/ai/reference/mcp-server

## Hosted Storybook MCP (QA #24, Brian 2026-12-20)
Always-on read-only MCP Worker for agents: https://design-mcp.jobhunter07.com/mcp
(Worker `jobhunter07-storybook-mcp`, source `mcp-worker/worker.js`, Cloudflare free tier).
Static Storybook Pages stays for humans; this Worker serves design knowledge to agents:
tools docs-list, docs-show, stories-find-by-component, get-storybook-story-instructions, tokens.
Data: published index.json cached 300s (refreshes itself after each Storybook deploy; no redeploy needed).
Local official addon MCP remains available via `npm run storybook` (localhost:6006/mcp) for
stories-preview/test-run during development. Crews: query hosted MCP before building any UI/design.
