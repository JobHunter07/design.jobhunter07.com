# Design — Themes Section

- Token source: `src/design/tokens/jh-theme.ts` — 11 color tokens
  (canvas/card/recessed/border/ink/muted/cta/secondary/sage/ochre/plum)
  + radius 10–26 + density + font pairing; preset values identical to
  the Support theme system so a preset looks the same everywhere.
- Components: `src/components/themes-hub/` (PresetGallery, ThemeMaker,
  SectionPreviews, TokenExport) consume CSS variables only.
- Stories: `src/stories/themes/` — Themes/Presets, Themes/Theme Maker,
  Themes/Token Controls (all tokens as controls), Themes/Section
  Previews, Themes/Token Export.
- Contrast guardrail: body pairs below WCAG 4.5:1 warn in plain words
  and block Save in the maker; measured, never eyeballed.
- Layer order + hub contract: plans `user-theme-settings-all-sites`.

- Everything gets MCP tools (Brian, Dec 22 11:23 PM ET): themes are
  MCP-controllable — a user's own AI agent can design/apply a theme.
  Hero copy: "Not a designer? No problem — give it to your AI agent and
  make it yours. Now, what are you going to design?"
