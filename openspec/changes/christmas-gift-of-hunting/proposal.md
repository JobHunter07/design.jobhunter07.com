# Christmas Theme — Give the Gift of Hunting

Brian Dec 23 2026: "Give the Gift of Hunting — help keep seekers free
forever." Refs JobHunter07/themes#7 (issue stays OPEN for Brian review).

## Where
JobHunter07/design.jobhunter07.com (Storybook Themes section)

## What
Opt-in Christmas preset `give-the-gift-of-hunting` ("Give the Gift of
Hunting"): pine/sage + orange-gold, snow motif, description "Give the
Gift of Hunting — help keep seekers free forever. Pine, sage and
orange-gold under fresh snow."

`JH_PRESETS['give-the-gift-of-hunting']` in `src/design/tokens/jh-theme.ts` (optional description/motif/optIn on JhTheme); PresetGallery shows description + snow motif; new story Themes/Presets > GiveTheGiftOfHunting; SectionPreviews picks it up automatically. JH_DEFAULT_THEME stays Sage Trailhead.

## Opt-in only
NOT the default, NOT the signed-out global/public theme, NOT forced on
any site. Users pick it in the hub/Storybook/MCP site or their AI agent
applies it via MCP `apply_theme` presetId. Existing theme layers carry
it to Hunt/Bounty/Blog/Support/root unchanged.

## Out of scope
No spending, deletions, pricing, or email changes. No new MCP tools.
