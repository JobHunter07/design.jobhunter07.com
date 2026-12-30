# JobHunter07 Design Specification

**Status:** Canonical. **Date:** 2026-12-23. **Machine-readable half:**
`src/design/tokens/scale.ts` (typed tokens + unit tests in `scale.test.ts`).
**Visual reference:** Storybook `Foundations/Design Specification`
(`src/stories/foundations/DesignSpecification.stories.tsx`) at
design.jobhunter07.com. **Change record:** plans repo
`openspec/changes/design-specification-six-systems/`.

This spec synthesizes six design systems (official docs, retrieved
2026-12-23) under JobHunter07's non-negotiables, then audits the live
sites against it. Where a source system conflicts with a
non-negotiable, the non-negotiable wins.

**Brian-approved defaults ("land it all", 2026-12-23) — decided, not
open:** button radius **12px** (pill = chips/avatars only) · card
radius **16px** · **mono kickers OUT** (kickers/labels are DM Sans
12px; mono survives only for code, keys, config names) · **Themes H1
is Title Case** like every other H1 · **Material Symbols Rounded** is
the one icon family (Outlined is drift). Machine-readable:
`JH_APPROVED_DEFAULTS` / `JH_AA_TOKENS` / `JH_HEADER` in scale.ts,
unit-tested. Design Storybook landed these 2026-12-23 (48px floor,
r12/r16, DM Sans kickers, gold-ink/slate AA tokens, header/logo
standard story); per-site landing is tracked in the change folder's
`test-results.md` and design#22 (issue stays OPEN for Brian).

## 0. Non-negotiables (win over every source system)

1. **Brand:** sage `#446B54` (structure, selected states, secondary
   emphasis), burnt-orange `#C75109` (the next action, true alerts —
   nothing else). Lighter sage green, never dark forest green; Hunt
   cards white, not cream.
2. **Type:** DM Serif Display, Title Case headings; DM Sans body.
   Never body copy or form labels in DM Serif.
3. **Icons:** Material Symbols **Rounded** only, every surface
   (Brian, 2026-12-23). Outlined is drift.
4. **ADD-first:** assume every seeker has a bad case of ADD and a very
   short attention span. One thing per screen, one entry at a time,
   UI holding their hand the entire way. Gamified wizard presentation,
   serious maths underneath — never hide a fail or skip a hard gate.
5. **Theme packs are self-contained:** a pack is a complete token set
   (colors + radius + density + font pairing) that looks right on
   every site without site-specific overrides.
6. **Tokens:** `--jh-*` CSS custom properties only. A raw hex or raw
   px spacing value in a component is a bug.
7. **Apple HIG is primary for usability/accessibility** decisions
   (iPad is the reference device); the other five systems inform
   scale, grid, and token mechanics.
8. **ONE spacing scale. No mixing.** Every layout spacing value comes
   from §3.1. Off-scale values (10, 14, 18, 22px…) are defects, not
   style.

## 1. Sources (official documentation, retrieved 2026-12-23)

### Apple Human Interface Guidelines
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados

### Google Material Design 3
- https://m3.material.io/foundations/layout/grids-spacing
- https://m3.material.io/styles/spacing
- https://m3.material.io/m3/pages/breakpoints
- https://m3.material.io/foundations/layout/grids-spacing/density
- https://m3.material.io/styles/typography/applying-type
- https://m3.material.io/foundations/designing/color-contrast

### Microsoft Fluent 2
- https://fluent2.microsoft.design/layout
- https://fluent2.microsoft.design/typography
- https://fluent2.microsoft.design/design-tokens
- https://fluent2.microsoft.design/color

### IBM Carbon
- https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/guidelines
- https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies
- https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color
- https://v10.carbondesignsystem.com/guidelines/spacing/overview/
- https://v10.carbondesignsystem.com/guidelines/2x-grid/overview/

### Atlassian Design System
- https://atlassian.design/foundations/spacing
- https://atlassian.design/foundations/grid
- https://atlassian.design/foundations/typography
- https://atlassian.design/foundations/typography/applying-typography
- https://atlassian.design/foundations/accessibility

### Ant Design
- https://ant.design/docs/spec/layout
- https://4x.ant.design/docs/spec/font
- https://ng.ant.design/components/grid/en
- https://ng.ant.design/components/layout/en

Retrieval notes: Apple's Layout page errored in the text fetcher on
2026-12-23; Apple facts come from its official Accessibility,
Typography, and Designing for iPadOS pages. Carbon's spacing table is
from its official v10 docs (same `$spacing-*` values in current use).
Ant breakpoints are from Ant's official NG-ZORRO grid/layout docs.

## 2. Comparison of the six systems

| Dimension | Apple HIG | Material 3 | Fluent 2 | IBM Carbon | Atlassian | Ant Design |
|---|---|---|---|---|---|---|
| Spacing | No single published ramp; margins 16pt compact / 20pt regular; safe-area driven | 8dp base; tokens 0,2,4,6,8,10,12,14,16,20,24,32,36,40,48,56,64,72 | 4px base; ramp 0,2,4,6,8,10,12,16,20,24,28,32,36,40,48,52,56 | 2,4,8,12,16,24,32,40,48,64,80,96,160; 8px mini-unit | 8px base; 0,2,4,6,8,12,16,20,24,32,40,48,64,80; bands 0–8 / 12–24 / 32–80 | 8px unit; vertical rhythm 8 small / 16 medium / 24 large |
| Grid | Safe areas + size classes; adapt to orientation/multitasking | Adaptive grid; panes 1 compact/medium, 2 expanded/large, 3 XL | 12-col common; also baseline, manuscript, modular | 2x grid: 16 col large+, 4-col backbone; gutter 32/16/1 | 12 desktop / 6 tablet / 2 mobile; gutter 12/16; margins 16/32 | 24-grid raster; fixed gutter, fluid columns |
| Typography | SF Pro/NY; semantic styles; default 17pt, min 11pt; Dynamic Type | 5 roles × 3 sizes; brand face display, plain face body; LH ~1.2 large, ~1.5 body | Caption 10/14–12/16; Body 14/20; Title 24/32–32/40; Display 68/92; sentence case | Productive (body 14, fixed) vs Expressive (body 16, fluid) | Headings 32/36…12/16; body 16/24, 14/20, 12/16; rem; long-form min 16 | Base 14/22; 10 sizes, use 3–5; weights 400/500/600 |
| Breakpoints | Size classes + orientation + multitasking | Compact <600; Medium 600–839; Expanded 840–1199; Large 1200–1599; XL 1600+ | 320/480/640/1024/1366/1920 | <672 / 672 / 1056 / 1312 / 1584 | 320/480/768/1024/1440/1768 | <576 / 576 / 768 / 992 / 1200 / 1600 |
| Touch targets | Default 44×44pt, min 28×28 | **48×48dp minimum**, even if icon is smaller | iOS/Web 44, Android 48 | Component heights 32/40/48 | "Large selectable targets", no number | No numeric minimum; dense enterprise |
| Accessibility | Text ≥200%; contrast 4.5:1 ≤17pt, 3:1 large/bold; never one sense | 4.5:1 small, 3:1 large/graphics/containers | 4.5:1 standard, 3:1 large/icons; never color alone | WCAG AA: 4.5 / 3 / 3 (UI) | 4.5 / 3; never color alone; reflow, reduced motion, semantic HTML | States WCAG AAA 7:1 aim for body/title |
| Hierarchy | Importance-first, grouping, adapt per context | Spacing groups + directs to key actions | Proximity = relationship; space = importance; one primary button | Type + proximity; repeatable modules lower cognitive load | Proximity, similarity, scale + whitespace | Proximity; 8/16/24 tiers separate levels |
| Tokens | Semantic styles adapt to appearance/settings | Spacing/type/color tokens; brand vs plain type | Two layers: global raw → alias semantic | Layer-aware semantic tokens | Space/color/type tokens, emphasis levels, focus token | Design tokens; theme via tokens |

**Consensus (safe to adopt):** 8 is the layout base, 4 the half-step;
proximity is hierarchy; contrast floor 4.5:1 / 3:1; never color
alone; semantic tokens not raw values; one primary action gets the
prominence; text must scale/reflow.

**Splits (the real choices):** body 14px enterprise vs 16–17px
reading-first; touch floor 44 vs 48; columns 12 vs 16/24; density
opt-in vs roomy-by-default; many type roles vs restraint (3–5 sizes).

### 2.1 Take / reject per system

**Apple HIG — TAKE** (primary for usability/accessibility):
importance-first layout, grouping, iPad adaptation to orientation /
multitasking / Dark Mode / text scaling, ≥200% text enlargement,
4.5/3 contrast, semantic text styles. **REJECT:** SF Pro/system fonts
(brand fonts win), 11pt as anything but a floor (our floor is 12px),
28pt minimum target (ours is 48px).

**Material 3 — TAKE:** 8dp base, breakpoint windows
(<600 / 600–839 / 840–1199 / ≥1200) and margins (16/24/32), 48dp
minimum target, brand-vs-plain typeface split (DM Serif = brand,
DM Sans = plain), line-height ~1.2 headings / ~1.5 body, density as
explicit opt-in that never breaks targets. **REJECT:** two/three-pane
seeker layouts at expanded widths (violates one-thing-per-screen;
Admin excepted), spacing steps 14/36/72, dynamic color without
contrast-validated pairs.

**Fluent 2 — TAKE:** two-layer tokens (global → alias semantic) as the
theme-pack model, proximity/space-as-importance, one primary button
per layout, manuscript (single-column) grid, breakpoint verbs
(reposition, resize, reflow, show/hide, re-architect), never color
alone, focus token discipline. **REJECT:** sentence-case headings
(Title Case wins), Caption 10px, spacing steps 20/28/36/52/56 as
layout values, Segoe/system fonts.

**IBM Carbon — TAKE:** short spacing ramp shape, 4-column backbone
thinking, productive-vs-expressive distinction (Admin dense vs seeker
expressive), layer-aware semantic tokens, WCAG AA across themes.
**REJECT:** 16-column grid, 32px default gutter (too wide for iPad
portrait cards; 32 is section spacing, not gutter), 1px condensed
gutter, 14px productive body as seeker default, Plex.

**Atlassian — TAKE:** spacing usage bands (0–8 compact, 12–24
component, 32–80 layout), only top-level containers align to grid,
rem-based type + reflow, 12px smallest token, long-form minimum 16px,
semantic heading order / one H1, emphasis levels, focus token
reserved for focus only, reduced-motion support. **REJECT:**
sentence-case headings, 14px default body for seeker screens,
Atlassian Sans, 6/2-column tablet/mobile grid as a separate system
(our card columns derive from the 12-col spans).

**Ant Design — TAKE:** restraint (3–5 type sizes in practice),
8/16/24 proximity tiers, weights 400/500/600, tabular numerals for
data, 24-grid **for dense Admin dashboards only**. **REJECT:**
24-grid for seeker/card layouts, 14px base body, dense-by-default
controls, fixed 1440 design board / fixed content width, system font
stack. (Ant's 7:1 aim is noted; our floor is 4.5/3 with brand pairs
checked individually — sage already clears 6:1 on white.)

## 3. The chosen system

Reference device: **iPad** (portrait 768–1024, landscape 1024–1366
CSS px class). Phone and desktop are adaptations of the iPad layout,
not separate designs.

### 3.1 Spacing — one scale, no mixing

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80` (4px base, 8px rhythm).
Tokens: `--jh-space-1:4px; -2:8px; -3:12px; -4:16px; -6:24px;
-8:32px; -12:48px; -16:64px; -20:80px` (key = multiples of 4px).

- Bands: 4–8 inside components / icon-to-label; 12–24 card padding
  and between related blocks; 32–80 section separation, page rhythm.
- Proximity tiers: 8 = related, 16 = grouped, 24+ = new level.
- The one thing on a screen gets 32–48px of clear space around it
  (space = importance). Equal spacing = equal weight. Never use a
  divider where spacing can group; dividers only for true list
  separation.
- 2/6px may exist only as internal icon-optical nudges inside a
  component, never as page spacing. 10/14/18/20/22/28px layout values
  are defects (audit M1: ~50% of current spacing is off-grid — the
  de-facto 2px grid loses; this scale wins).

### 3.2 Breakpoints, margins, grid

| Window | Width | Margin | Layout |
|---|---|---|---|
| Compact | <600 | 16 | 1 pane, 1 column, bottom primary action |
| Medium | 600–839 | 24 | Wizard 1 pane; cards 2-up |
| Expanded | 840–1199 | 32 | Wizard stays 1 focused column (+ optional orientation/progress rail, never a second task); cards 3-up; Admin may go 2-pane |
| Large | ≥1200 | 32 | Cards 4-up max; max-width caps so lines/targets don't stretch; Admin/data may use full width |

- **Manuscript wizard:** single centered column, max-width **720px**,
  prompt measure ~45–60 characters. Reading columns max ~65ch.
  Browse max 1200px.
- **Card/browse:** 12-column grid over a 4-column backbone (cards span
  12 → 6 → 4 → 3), gutter **16px** phone/iPad portrait, **24px**
  landscape/desktop.
- **Ant 24-grid: dense Admin dashboards only.** Never seeker screens.
- Only top-level containers align to the grid; inside cards, spacing
  tokens rule (prevents icon/button grid-lock).
- Across breakpoints: reposition, resize, reflow, show/hide,
  re-architect — decided per screen, never by device name.

### 3.3 Typography

| Style | Font | Size/line-height | Case | Use |
|---|---|---|---|---|
| Display | DM Serif Display | 40/48 | Title Case | Marketing/hero only |
| H1 | DM Serif Display | 32/40 | Title Case | One per screen |
| H2 | DM Serif Display | 24/32 | Title Case | Section headings |
| H3 | DM Serif Display | 20/28 | Title Case | Card/block headings |
| Body | DM Sans | 16/24 | Sentence case | Default text |
| Body Small | DM Sans | 14/20 | Sentence case | Secondary text, Admin density |
| Label | DM Sans 600 | 14/20 | Sentence case | Form labels, buttons |
| Caption | DM Sans | 12/16 | Sentence case | Floor — nothing smaller, anywhere |

Tokens: `--jh-text-{display,h1,h2,h3,body,body-small,label,caption}-{size,line-height}`,
`--jh-font-display`, `--jh-font-body`. rem-based in CSS; must survive
200% text scaling/zoom with reflow and no clipped actions. Semantic
heading order, one H1 per screen, no skipped levels; visual size ≠
heading level. All-caps only for tiny eyebrow/kicker labels with
letter-spacing, sparingly. **Kickers are DM Sans 12px — mono kickers
are OUT (Brian, 2026-12-23)**; mono survives only for code, keys and
config names. Every H1 is Title Case, Themes included.

### 3.4 Color and contrast

Computed 2026-12-23 (WCAG relative luminance):

| Pair | Ratio | Verdict |
|---|---:|---|
| Sage `#446B54` on white / white on sage | 6.04:1 | ✅ Normal text safe — primary/structure |
| Burnt-orange `#C75109` on white / white on orange | 4.56:1 | ✅ Passes, almost no margin — large text, buttons, icons; **no small orange text on cream/tints** (on cream it is 4.23:1, fail) |
| Sage on burnt-orange, either direction | 1.33:1 | ❌ **Never pair** for text, icons, or meaning; separate by white/neutral space |

- Floor: **4.5:1** normal text; **3:1** large text, icons, essential
  UI boundaries. **Never color alone:** state = Material icon + text
  label + shape/position (gate pass/fail = check/alert icon +
  "Pass/Fail" text, not colored dots alone).
- Hover/active states must also pass (audit H2: blog hover
  `#e4572e` white-on = 3.68:1 fail; Bounty gold button white-on
  `#C9932B` = 2.73:1 fail — gold takes dark text, as Hunt does).
- Dark surfaces: neither brand color works as text on dark (sage on
  black 3.48:1). Every theme pack defines **paired**
  foreground/background tokens, validated 4.5/3 per pair, light and
  dark. A pack that fails pairs does not ship.

### 3.5 Touch targets

- **48px minimum** target (Material; satisfies Apple 44), **56px**
  primary action height. Tokens `--jh-target-min:48px`,
  `--jh-target-primary:56px`, `--jh-icon-size:24px`.
- Visual Material icon is 24px centered inside the 48px target.
  Icon-only buttons carry an accessible name (aria-label) and a
  tooltip where meaning isn't obvious.
- No density mode shrinks seeker-facing targets. Dense rows are
  Admin-only, mouse/keyboard context, and anything touchable stays
  ≥48px even there.

### 3.6 Buttons, cards, forms, navigation

**Buttons.** One primary action per screen: burnt-orange filled,
56px tall, Material icon + verb label, radius `--jh-radius-control`
12px. Secondary: sage outline/filled, ≥48px. Tertiary/text: ≥48px
target even if visually text. Pill (999px) is for chips/avatars
only, not actions (Brian approved 12px, 2026-12-23). Orange is spent only on the next action and true
alerts — if everything is orange, nothing is. Button padding from
the scale (12/24 primary, 12/16 secondary). Focus: 2px
`--jh-focus` ring + offset, visible always; selected ≠ focused, both
treatments stack.

**Cards.** White surface (Hunt cards white, not cream), 1px
`--jh-border`, radius `--jh-radius-card` 16px (theme pack
`--jh-radius` may restyle cards 10–26; controls keep 12), padding
16–24px by density (§3.8), internal gaps 8/12/16. Card heading H3
Title Case; "Skills needed", never "Gaps". Whole-card tap targets
≥48px; nested actions keep their own 48px targets.

**Forms.** One entry at a time in wizards (one thing per screen).
Visible labels always — placeholder is never the label. Inputs ≥48px
tall, 16px font (prevents iOS zoom), radius 12, padding 12/16.
Errors: icon + text + position, never color alone; error text ≥14px.
Help text Body Small. Required/optional stated in words.

**Navigation.** Same Hunt logo everywhere: compass in a dark square +
wordmark + site subline, one lockup size per breakpoint (audit H5:
currently 30–52px, four header treatments, three footers — unify).
Header height on-scale, nav items ≥48px targets, current location
shown by icon/label/position, not color alone. Wizard progress is
orientation (rail/step indicator), never a second task. Footer: one
treatment, sage-900 class surface, on-scale padding (32/24).

### 3.7 Motion

Motion explains change (where did this come from, what happens
next); it never decorates a wizard step. Brian, 2026-12-29: nine UI
animation libraries reviewed (source
https://x.com/maxinspo/status/2137854867913818434; research record
`jobhunter07/motion-dec29/research.md`). Patterns land here as tokens
+ Storybook demos first (`Foundations/Motion`,
`src/stories/foundations/Motion.stories.tsx`); **no animation
dependency is added to this repo**, and a site installs a package
only when its own change proves need, bundle cost, and
reduced-motion behaviour. Machine-readable half:
`src/design/tokens/motion.ts` (+ `motion.test.ts`).

**Durations — one scale, no mixing** (like spacing §3.1):
`--jh-motion-duration-instant:0ms` (reduced motion; state that must
simply be true), `-fast:120ms` (press feedback, toggle thumb, copy
confirmation), `-base:200ms` (default entrance/settle/progress),
`-slow:320ms` (rolling digits, spring settle, one deliberate
reveal — the ceiling). Nothing seeker-facing animates longer.

**Easing tokens** (`--jh-ease-*`; bezier-easing pattern — the same
four numbers drive CSS `cubic-bezier()` and any JS easing; off-token
curves are defects):

| Token | cubic-bezier | Use |
|---|---|---|
| `trail-out` | `(0.22, 1, 0.36, 1)` | Default entrance / settle |
| `trail-in` | `(0.64, 0, 0.78, 0)` | Exit only; never blocks the next thing |
| `gate-in` | `(0.16, 1, 0.3, 1)` | Hard-gate / match-card reveal, slow duration |
| `spring-soft` | `(0.34, 1.56, 0.64, 1)` | CSS spring approx.: toggle, copy check |
| `spring-snappy` | `(0.34, 1.3, 0.64, 1)` | CSS spring approx.: press/selected feedback |
| `linear` | `linear` | Progress fill and loading only |

Real JS springs (Motion pattern): soft = stiffness 170 / damping 26
/ mass 1; snappy = 300 / 30 / 1. Where Motion is adopted on a site:
`LazyMotion` + `<MotionConfig reducedMotion="user">` at the root.

**Reduced motion is ALWAYS instant.** `prefers-reduced-motion:
reduce` (or an in-app toggle) means duration **0** and the final
state immediately — not shorter, not an opacity fade that still
takes time. No parallax, no auto-playing or looping animation,
nothing flashes. This is encoded as `motionDuration(key, reduced)`
returning 0 and regression-tested for every duration token.

**ADD rule + targets.** One moving thing per screen, guiding the eye
to the one next action; never loops, marquees, sparkles, ambient
backgrounds, or pointer-follow effects competing with content.
Targets stay ≥48px (§3.5) during and after motion; nothing moves
the primary action while the user is aiming at it. Feedback is
icon/text/shape, never color alone (§3.4).

**iPad perf budget + no CLS.** iPad Safari is the reference device.
Animate `transform` and `opacity` only — width/height/top/left
animation is banned; progress fills use `scaleX`. Reserve final
space up front (tabular numerals for rolling digits, fixed-size
loading buttons) so layout shift is **0**. Backdrop-filter
displacement, WebGL/canvas loops, and pointer-follow effects are
guilty until proven cheap on iPad. Numbers animate on value
*change*, never as a count-up loop on page load; one hero number
per screen.

**Library adopt / defer / reject** (licenses/sizes from research
2026-12-29; mostly MIT — React Bits + Animate UI are MIT + Commons
Clause: usable in JobHunter07's own product, **never in template
packs or anything sold as a kit**):

| Library | Repo | Verdict | Pattern / reason | License / size |
|---|---|---|---|---|
| NumberFlow | `barvian/number-flow` | **Adopt pattern** | Rolling digits (Fit Score/pay/counts), on-change only, reduced-motion default on | MIT; ~6–9 kB gzip |
| Motion | `motiondivision/motion` | **Adopt pattern** | Core engine where JS motion is needed; springs + layout settle, LazyMotion | MIT core (Motion+ skipped); ~34 kB full / ~4.6 kB LazyMotion start |
| bezier-easing | `gre/bezier-easing` | **Adopt tokens** | Curves as shared data above; package only where JS interpolates | MIT; ~1–2 kB est. |
| affectUI | `flohoeller/affectui` | Defer — Design only | Agent-UI patterns trialled in Storybook (React 19); blocks Hunt React 18; Pro skipped | MIT free items; per-file |
| Magic UI | `magicuidesign/magicui` | Defer — Design only | Copy/progress patterns demoed here; Tailwind beside MUI + weak reduced-motion coverage block sites | MIT free (Pro skipped); per-component + Motion |
| React Bits | `DavidHDev/react-bits` | Defer — Design only, **prioritized trial** (Brian 2026-12-29) | Tasteful CSS-variant pieces demoed in Foundations/Motion: hero headline reveal, subtle static background, spotlight/tilt card; no distracting text/looping/WebGL on seeker surfaces | MIT + Commons Clause — never template packs |
| Animate UI | `imskyleen/animate-ui` | Defer — Design only | Toggle/loading patterns reimplemented here; duplicates MUI primitives | MIT + Commons Clause — never template packs |
| dnd-kit | `clauderic/dnd-kit` | Defer | No reorder feature exists; adopt only for real drag + keyboard alternative + 48px handles | MIT; legacy core ~13.9 kB gzip, new line pre-1.0 |
| Liquid Glass React | `rdev/liquid-glass-react` | **Reject** | ~33 kB, React 19 peer, Safari/iPad displacement invisible, stale since Jun 2025, contrast risk | MIT; ~33 kB gzip |

Demos in `Foundations/Motion` (CSS/JS, sage `#446B54` / orange
`#C75109`, DM fonts, Title Case): rolling number, spring/gate card
reveal, copy-button feedback, progress bar, toggle, loading button,
easing-curve visualizer, reduced-motion toggle, plus the prioritized
React Bits trial (hero headline reveal, subtle static background,
spotlight/tilt card — CSS-variant style reimplementations, static
under reduced motion, no copied source). Site crews copy the tokens
and behaviour, not the demo code wholesale.

**React Bits MCP workflow (note only):** shadcn registry
`@react-bits` at `https://reactbits.dev/r/{name}.json`
(https://reactbits.dev/get-started/mcp). A separate crew is
evaluating MCP config / `components.json`; this change deliberately
adds no `components.json` to avoid collision. Any component pulled
through that registry still passes §3.7 (tokens, reduced-motion
instant, iPad budget, Commons-Clause kit ban) before site use.

### 3.8 Tokens — two layers, density, legacy collision

**Layer 1 (theme pack may change):** `--jh-canvas, --jh-card,
--jh-recessed, --jh-border, --jh-ink, --jh-muted, --jh-cta,
--jh-secondary, --jh-sage, --jh-ochre, --jh-plum` (jh-theme.ts),
plus `--jh-radius` (10–26), density, font pairing. Packs are
self-contained and contrast-pair-validated (§3.4).

**Layer 2 (semantic; components consume only these):** Layer 1 names
as consumed semantics plus `--jh-bg, --jh-surface, --jh-text,
--jh-text-muted, --jh-action-bg, --jh-action-text, --jh-selected-bg,
--jh-focus, --jh-space-*, --jh-text-*, --jh-radius-control,
--jh-radius-card, --jh-font-display, --jh-font-body,
--jh-target-min, --jh-target-primary, --jh-icon-size,
--jh-wizard-max-width` (scale.ts `scaleToCssVars()`). Focus token is
reserved for focus only.

**Density** selects on-scale steps, never a fractional multiplier
(legacy `--jh-density` 0.85/1.18 produces off-scale values;
deprecated for new work): compact = card padding 16 / section gap 24
(**Admin-only opt-in**), comfortable = 24/32 (default), roomy =
32/48. Targets never below §3.5.

**Legacy collision (documented, phased fix — do not silently
rename):** `.storybook/preview.ts` injects `--jh-border` /
`--jh-secondary` from `theme.ts` (border `#E7E5E4`, secondary amber
`#F59E0B`), while `jh-theme.ts` `themeToCssVars()` emits the same
names from a theme pack (preset border; secondary slate `#4A607A` in
default presets — and "secondary" has meant sage on some live sites).
Last layer loaded wins. Until the rename lands: never rely on
`--jh-secondary` for hue or meaning (use `--jh-sage` / `--jh-cta`);
theme pack is authority for `--jh-border` inside themed surfaces.
Fix (Phase 1): rename preview tokens to `--jh-legacy-border` /
`--jh-legacy-secondary`, migrate consumers, delete. Encoded in
`scale.ts` as `JH_LEGACY_TOKEN_COLLISIONS` with a regression test.

## 4. Audit — live sites vs this spec (2026-12-23, source-measured)

Method/limits: live text fetch returned copy only (Bounty/Admin are
JS shells; no computed CSS), so px values are measured from local
source, not a rendered browser. A live-browser visual pass
(desktop/iPad/phone, light/dark, measured rects) is still required
before calling any item visually confirmed/fixed. Local Admin may be
a stale snapshot — verify live before acting. Blog theme packs and
Admin Themes were excluded (parallel crew). Full audit:
`~/workspace/proactivity/design-spec-six/audit.md` (workspace record).

Scoreboard (source): Blog sage/orange/fonts ✓, radius 18, pill
buttons; Hunt sage ✓ but CTA `--clay:#B96A32` ✗, global min-height
36px; Bounty sage token `#5B8570` ✗, CTA `#B96A32` ✗, 36px floor;
Root sage ✓, CTA `#B96A32` ✗, DM Sans-only headings ✗; Admin (local,
maybe stale) no spec sage, system fonts, but 44px button floor ✓;
Themes sage `#5B7F63` ✗, CTA ✓; Support presets ✓✓; Design stories
carry slate/gold mocks that would fail AA if shipped. Off-grid
spacing: ~41–56% of px padding/margin/gap values per site; dominant
offenders 10/14/6/18/22px.

### HIGH

- **H1 Touch targets below floor; the global floor itself is 36px**
  (Hunt/Bounty `min-height:36px`, `.btn` 40/42px, blog header CTA
  ≈36px desktop / ≈26px phone, Themes small buttons ≈37px, Support
  compact density ≈40px). Spec: 48 min / 56 primary.
- **H2 CTA orange is three colors; Hunt/Bounty/Root `#B96A32` fails
  AA** (white-on 4.06:1; on cream 3.77; clay pill 3.38). Blog hover
  `#e4572e` white-on 3.68 fail. Bounty gold button white-on `#C9932B`
  2.73 fail (Hunt's dark-text-on-gold 5.56 passes — copy Hunt).
- **H3 Sage drifts:** Bounty `--jh-sage:#5B8570` white-on 4.17 fail;
  Themes `#5B7F63` link-on-canvas 4.17 fail; token names diverge
  (`--green-800` / `--jh-sage` / `--jh-secondary` / `--sage`), same
  names with different values — theme loader can't be trusted
  cross-site.
- **H4 Root + Admin (local) have no DM Serif headings** (Root bold
  sans 52/34/22; Admin system stack). JetBrains Mono kickers on
  Hunt/Bounty are a third voice — in or out, Brian decides.
- **H5 No shared header/footer:** logo 30–52px (Hunt gold circle vs
  dark-square rule), four header surfaces, three footer treatments,
  brand subline 9.5–13px (below the 12px floor on most sites).

### MEDIUM

- **M1** 4/8 rhythm is not the operating grid anywhere (~50%
  off-grid; Support/Themes density tokens themselves encode 2px-grid
  values — fixing components alone won't fix it).
- **M2** Button shape splits pill vs 10–12px radius; six paddings, no
  shared button token.
- **M3** Card radius 14/16/18/20px, padding 18–32px, no common value;
  radius is per-component, not per-system.
- **M4** Material icons only on Hunt/Bounty/Support/Design; Rounded
  vs Outlined split; Blog/Root/Themes/Admin have none.
- **M5** Title Case mostly holds live; Themes H1 is sentence case
  (deliberate voice line — keep or change, Brian decides); uppercase
  mono kickers need the §3.3 carve-out (now specified).
- **M6** Muted/secondary text is borderline-by-design (4.51–4.98);
  any theme lightening tips it under 4.5. Design-story slate
  `#94A3B8` on white 2.56 and gold `#C9A227` white-on 2.42 fail —
  Storybook is the reference, so mocks must pass too.

### LOW

Micro type steps (9.5–14.5px, no type token); canvas/paper drift
(cream vs `#F4F7F2` vs sage-pale); shadow/border drift; container
widths 1080–1560; focus states unevenly specified in source.

**Already matching (keep):** Blog/Support/Themes CTA `#C75109`;
Blog/Hunt/Root/Support sage `#446B54` present; DM Serif + DM Sans on
5 of 8 surfaces; sage passes AA on white/cream; Admin-local 44px
floor; Material Symbols Rounded inside Hunt/Bounty; Title Case live
on Blog/Root/Support.

## 5. Phased fix plan (severity-ordered; each phase = regression tests first)

**Phase 0 — foundation (this change, done):** DESIGN.md, `scale.ts`
tokens + unit tests, Storybook Foundations story, legacy-collision
documentation. No site code touched (stale local copies + parallel
crew make site edits unsafe from here).

**Phase 1 — token sweep (H2, H3, M1, legacy collision):** one
`--jh-sage:#446B54`, one `--jh-cta:#C75109` (never small text on
cream); kill `#B96A32` / `#5B8570` / `#5B7F63`-as-sage / `#c2511d`;
fix blog hover + Bounty gold-button text; rename preview
`--jh-legacy-border` / `--jh-legacy-secondary`; density tokens move
on-scale (16/24, 24/32, 32/48). Verify: contrast-pair script green
per site/pack; Playwright token assertions; visual compare
desktop/iPad/phone light/dark.

**Phase 2 — touch floor (H1):** global floor 48px, primary 56px;
delete/raise `.sm`/small variants; header CTAs first, phone width
included. Verify: Playwright target-size audit (every interactive
element ≥48) per site + screenshots.

**Phase 3 — type + chrome (H4, H5, M2, M3, M4):** Root/Admin DM
Serif headings (after confirming live Admin source); one logo lockup
(compass dark square + wordmark + subline ≥12px), one header, one
footer; buttons radius 12 / cards 16–24 padding from tokens; Material
Rounded everywhere icons exist (adopt on Blog/Root/Themes/Admin or
specify the exception). Verify: Storybook-vs-live visual compare,
measured rects, regression test per divergence.

**Phase 4 — rhythm + polish (M1 remainder, M5, M6, LOW):** spacing
sweep 10→8/12, 14→16, 18→16/20, 22→24, 6→8 at token level;
muted-text pairs re-validated with margin; container widths aligned
(wizard 720 / browse 1200); focus-visible everywhere. Verify: A-to-Z
suite green, E2E live after deploy, Clarity signal re-check.

**Brian decisions — DECIDED 2026-12-23 ("land it all"):** button
radius 12 (pill = chips only); card radius 16; mono kickers OUT
(DM Sans kickers); Themes H1 Title Case; Material Symbols Rounded
everywhere icons exist (adopt on Blog/Root/Themes/Admin in their
site phases). Still open: Admin live-source confirmation before
Phase 3 Admin work. Gold/slate AA tokens: gold `#C9A227` fill-only
with dark ink (6.59:1), gold text/boundaries `--jh-gold-ink
#7A5C00` (6.00:1 on cream); slate `#94A3B8` dark-surface only
(5.71–6.96:1), slate on light `#475569` (7.58:1).
## 6. OG / Twitter Media — X Card Cache (Brian, 2026-12-24: "nice find please doc it")

Every site ships a code-generated **1200×630** OG card:
`og:image` + `og:image:width/height/alt`, `twitter:card`
`summary_large_image`, `twitter:image` + alt. Cards live in
Storybook Foundations/OG Cards (full-size + 504px X timeline +
320px phone QA).

**The finding:** X caches Twitter/OG card data for **~7 days keyed
to the canonical `og:url`**, and UTM/query strings are
normalized/stripped — a "fresh" utm URL does **not** bust the card
cache. Changing `og:image` alone will not show on X until recrawl.
There is no public X force-refresh; the Card Validator preview was
removed in 2022.

**Fix pattern (proven 2026-12-24):**
1. Versioned image filename: `og-<site>-vN.png` (bump N every change).
2. A never-seen path with its own `og:url` for immediate sharing —
   e.g. `jobhunter07.com/share/` → `og-root-v3.png`, SEO canonical
   still points home. Tweet that path; the bare domain refreshes on
   X's own ~7-day recrawl.
3. Fallback: attach the PNG natively to the tweet.

**Before blaming cache, verify:** fetch the page as Twitterbot UA
and confirm a single `og:image`/`twitter:image` (no duplicates),
correct dims/alt; check Cloudflare `cf-cache-status` is not serving
stale HTML. On 2026-12-24 all 8 sites were clean single v2 tags,
Cloudflare DYNAMIC — cache key was the sole cause.
## 7. Signed-In Header Avatar Chip (Brian QA, 2026-12-24)

Every site with a signed-in state shows the same header chip. Plain
name or email text alone (Root "Brian", Themes email pill, Blog
person-icon + name) is a defect. Hunt is the reference implementation.

**Chip contract (all sites):**
- One pill button/link, `min-height:48px` touch target, containing in
  order: round photo, display name, `expand_more` chevron (18px).
- Photo: 38×38px, `border-radius:50%`, `object-fit:cover`, 2px ring
  (`#E9D9AE` on dark header), `display:block`, `flex:none`.
- Name: 14px bold; fall back name → email. Menu head repeats photo
  (38px; 46px `.lg` on account page) + name + email small.
- Menu: Account Settings, Sign Out (Sign Out lives in the menu, not
  as a separate header button). `aria-haspopup`, `aria-expanded`,
  `title`=email on the chip button.
- Alt text: `alt=""` (decorative; name text beside it is the label).
- `referrerpolicy="no-referrer"` on every avatar `<img>` — Google
  profile photos (`lh3.googleusercontent.com`) 403/hotlink-block
  without it on some referrers.
- Fallback: no picture, or image `onerror`, → initials disc, same
  38px circle, sage/clay fill (`--jh-sage #446B54` family; Hunt uses
  clay), white 900-weight initials. Never a broken-image icon, never
  person-glyph-only when a name is known.
- CSP: if a site ships CSP, `img-src` must allow
  `https://*.googleusercontent.com` (Google) and the Supabase
  storage host if avatars are ever self-hosted. As of 2026-12-24 no
  JobHunter07 site ships a CSP `img-src`, so nothing blocks avatars
  today — do not add CSP without these hosts.

**Where the picture comes from (two identity paths, same fields):**
- Hunt (direct Google OAuth): `GET openidconnect.googleapis.com/v1/userinfo`
  → `{sub, name, email, picture}` (`src/lib/google-auth.js`
  `fetchIdentity`); chip in `src/App.jsx` `.acct-btn`, CSS
  `src/index.css` `.acct-photo`.
- Supabase SSO sites (Blog, Themes, Root, Bounty, Support): shared
  `jh07-session` cookie (`Domain=.jobhunter07.com`) carries the
  Supabase session; user object `user_metadata` holds
  `full_name`/`name` and `avatar_url`/`picture` from the Google
  identity. Server `/me` endpoints must pass `name` + `avatar_url`
  through — stripping `user_metadata` (Themes worker `authenticate`)
  is what leaves a site with email-only. Client-only sites may read
  name+avatar from the session cookie / a `jh07-user-name` +
  `jh07-user-avatar` localStorage pair written at sign-in, but the
  pair must actually be written by the sign-in site.

**Logo lockup reminder:** header mark is the compass in a dark
square + wordmark + site subline on every site — an orange dot /
plain shape in a dark square (Themes, 2026-12-24 QA) is a defect.

**Regression test per site:** signed-in fixture with picture →
`img` present, round, `referrerpolicy=no-referrer`; fixture without
picture → initials disc; broken picture URL → initials via onerror;
chip target ≥48px. Visual compare vs Hunt chip desktop/iPad/phone,
light/dark.
