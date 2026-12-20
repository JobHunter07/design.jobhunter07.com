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
