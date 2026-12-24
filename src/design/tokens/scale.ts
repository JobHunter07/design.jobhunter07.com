/**
 * JobHunter07 design scale — the machine-readable half of DESIGN.md
 * (repo root). Six-system research + live-site audit, 2026-12-23:
 * Apple HIG (primary for usability/accessibility), Material Design 3,
 * Microsoft Fluent 2, IBM Carbon, Atlassian, Ant Design.
 *
 * Non-negotiables that win over every source system: sage #446B54,
 * burnt-orange #C75109, DM Serif Display Title Case headings / DM Sans
 * body, Material icons only, ADD-first one thing per screen, theme
 * packs self-contained, --jh-* tokens, ONE spacing scale (no mixing).
 *
 * This module is additive: it does not change theme.ts or jh-theme.ts
 * values. See JH_LEGACY_TOKEN_COLLISIONS for the known name clash.
 */

/** Brand anchors. Sage = structure/selected; orange = next action only. */
export const JH_BRAND = {
  sage: '#446B54',
  orange: '#C75109',
} as const;

/**
 * Contrast floors (all six systems agree): 4.5:1 normal text,
 * 3:1 large text / icons / essential UI boundaries. Never color alone.
 * Sage on white 6.04:1, white on orange 4.56:1, sage on orange 1.33:1
 * — sage and orange must never be paired for text, icons, or meaning.
 */
export const JH_CONTRAST = {
  normalText: 4.5,
  largeTextAndUi: 3,
  sageOnWhite: 6.04,
  whiteOnOrange: 4.56,
  sageOnOrange: 1.33,
} as const;

/**
 * THE spacing scale: 4px base, 8px rhythm. Keys are multiples of 4px
 * (--jh-space-4 = 16px). No other layout spacing value is allowed;
 * 2/6px exist only as internal icon-optical nudges inside a component.
 * Bands: 4-8 inside components, 12-24 card padding / related blocks,
 * 32-80 section separation. Proximity tiers: 8 related, 16 grouped,
 * 24+ a new level. The one thing on a screen gets 32-48px clear space.
 */
export const JH_SPACING = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  12: 48,
  16: 64,
  20: 80,
} as const;
export type JhSpaceKey = keyof typeof JH_SPACING;
export type JhSpaceValue = (typeof JH_SPACING)[JhSpaceKey];

export type JhFontFamily = 'display' | 'body';

export interface JhTypeStyle {
  /** display = DM Serif Display (Title Case headings); body = DM Sans. */
  family: JhFontFamily;
  size: number;
  lineHeight: number;
  weight: number;
  /** Headings are Title Case; body/labels/buttons are sentence case. */
  casing: 'Title Case' | 'sentence case';
}

/**
 * Restrained type scale: 4 heading + 4 text styles. 16px body default
 * (reading-first, not enterprise 14), 12px absolute floor — nothing
 * smaller anywhere. rem-based in CSS so text scaling/reflow works.
 */
export const JH_TYPE = {
  display: { family: 'display', size: 40, lineHeight: 48, weight: 400, casing: 'Title Case' },
  h1: { family: 'display', size: 32, lineHeight: 40, weight: 400, casing: 'Title Case' },
  h2: { family: 'display', size: 24, lineHeight: 32, weight: 400, casing: 'Title Case' },
  h3: { family: 'display', size: 20, lineHeight: 28, weight: 400, casing: 'Title Case' },
  body: { family: 'body', size: 16, lineHeight: 24, weight: 400, casing: 'sentence case' },
  bodySmall: { family: 'body', size: 14, lineHeight: 20, weight: 400, casing: 'sentence case' },
  label: { family: 'body', size: 14, lineHeight: 20, weight: 600, casing: 'sentence case' },
  caption: { family: 'body', size: 12, lineHeight: 16, weight: 400, casing: 'sentence case' },
} as const satisfies Record<string, JhTypeStyle>;
export type JhTypeKey = keyof typeof JH_TYPE;

export const JH_FONT_STACKS: Record<JhFontFamily, string> = {
  display: "'DM Serif Display', Georgia, serif",
  body: "'DM Sans', system-ui, sans-serif",
};

export type JhBreakpointKey = 'compact' | 'medium' | 'expanded' | 'large';

export interface JhBreakpoint {
  min: number;
  /** Inclusive max width; null = unbounded. */
  max: number | null;
  /** Page margin in px (on the spacing scale). */
  margin: JhSpaceValue;
  /** Card-grid columns at this width (12-col spans, 4-col backbone). */
  cardColumns: number;
}

/**
 * Material pane windows, iPad-tuned. The wizard stays one focused
 * column at every width: extra width buys breathing room and an
 * orientation rail, never a second competing task (ADD constraint
 * overrides Material's two-pane recommendation; Admin may go 2-pane).
 */
export const JH_BREAKPOINTS: Record<JhBreakpointKey, JhBreakpoint> = {
  compact: { min: 0, max: 599, margin: 16, cardColumns: 1 },
  medium: { min: 600, max: 839, margin: 24, cardColumns: 2 },
  expanded: { min: 840, max: 1199, margin: 32, cardColumns: 3 },
  large: { min: 1200, max: null, margin: 32, cardColumns: 4 },
};

export function breakpointForWidth(width: number): JhBreakpointKey {
  if (width < 600) return 'compact';
  if (width < 840) return 'medium';
  if (width < 1200) return 'expanded';
  return 'large';
}

/**
 * Manuscript-first grid: wizard/one-thing screens are a single centered
 * column (max 720px); browse/card screens use 12 columns over a
 * 4-column backbone, gutter 16-24px. Ant's 24-grid is for dense Admin
 * dashboards only. Only top-level containers align to the grid; inside
 * cards, spacing tokens rule.
 */
export const JH_GRID = {
  wizardMaxWidth: 720,
  readingMaxCh: 65,
  browseMaxWidth: 1200,
  columns: 12,
  backboneColumns: 4,
  dashboardColumns: 24,
  gutter: { min: 16, max: 24 },
} as const;

/**
 * Touch targets: 48px minimum (Material; satisfies Apple's 44),
 * 56px primary action height, 24px Material icon centered inside the
 * target. No density mode may shrink a seeker-facing target below 48.
 */
export const JH_TOUCH = {
  min: 48,
  primary: 56,
  icon: 24,
} as const;

/**
 * Radius: controls 12, cards 16, pill for chips/avatars only.
 * --jh-radius stays the theme-pack card radius (jh-theme.ts, 10-26,
 * preset default 20); packs may restyle cards but controls keep 12 so
 * the same action reads as the same product on every site.
 */
export const JH_RADIUS = {
  control: 12,
  card: 16,
  pill: 999,
} as const;


/**
 * Brian-approved defaults — "land it all" (2026-12-23). These close the
 * audit's open questions; they are decisions, not suggestions:
 * button radius 12 (pill = chips/avatars only), card radius 16,
 * mono kickers OUT (kickers/labels are DM Sans; mono survives only for
 * code, keys and config names), Themes H1 is Title Case like every
 * other H1, and the one icon family is Material Symbols Rounded
 * (Outlined is drift wherever it appears).
 */
export const JH_APPROVED_DEFAULTS = {
  buttonRadius: 12,
  cardRadius: 16,
  kickerFont: 'body',
  kickerSize: 12,
  monoKickers: false,
  iconFamily: 'Material Symbols Rounded',
  themesH1Casing: 'Title Case',
} as const;

/**
 * AA-safe replacements for the audit's slate/gold fails (M6).
 * Gold #C9A227 is a FILL only: dark ink on it is 6.59:1, but white on
 * it is 2.42:1 and gold text/borders on cream are 2.32:1 — both fail.
 * Gold as text or an essential boundary uses --jh-gold-ink #7A5C00
 * (6.00:1 on cream #FDFAF3, 6.25:1 white-on). Slate #94A3B8 passes on
 * dark surfaces only (6.96:1 on #0F172A, 5.71:1 on #1E293B; 2.56:1 on
 * white — fail); slate text on light uses #475569 (7.58:1 on white).
 */
export const JH_AA_TOKENS = {
  goldFill: '#C9A227',
  goldInk: '#7A5C00',
  goldInkOnCream: 6.0,
  darkOnGoldFill: 6.59,
  slateOnDarkHex: '#94A3B8',
  slateOnDark: 5.71,
  slateOnLightHex: '#475569',
  slateOnLight: 7.58,
} as const;

/**
 * Header/logo standard (audit H5): the same lockup on every site —
 * compass in a dark square (40px mark, 12px radius) + wordmark +
 * site subline at the 12px floor (never 9.5-11px, never mono).
 * Nav items are 48px targets; one footer treatment, sage-900 class
 * surface, 32px vertical / 24px horizontal padding (on-scale).
 */
export const JH_HEADER = {
  markSize: 40,
  markRadius: 12,
  sublineSize: 12,
  navTargetMin: 48,
  footerPaddingY: 32,
  footerPaddingX: 24,
} as const;

export type JhDensityKey = 'compact' | 'comfortable' | 'roomy';

/**
 * Density selects on-scale steps; it never multiplies spacing by a
 * fraction (the legacy --jh-density 0.85/1.18 multiplier produces
 * off-scale values and is deprecated for new work). Compact is an
 * explicit Admin/data-table opt-in only, and even there targets stay
 * >= 48px for anything touchable.
 */
export const JH_DENSITY: Record<
  JhDensityKey,
  { cardPadding: JhSpaceValue; sectionGap: JhSpaceValue; minTarget: number; adminOnly: boolean }
> = {
  compact: { cardPadding: 16, sectionGap: 24, minTarget: 48, adminOnly: true },
  comfortable: { cardPadding: 24, sectionGap: 32, minTarget: 48, adminOnly: false },
  roomy: { cardPadding: 32, sectionGap: 48, minTarget: 56, adminOnly: false },
};

/**
 * Known legacy collision (documented, not silently "fixed" — renaming
 * either side breaks live consumers; phased fix in DESIGN.md):
 * .storybook/preview.ts injects --jh-border/--jh-secondary from
 * theme.ts (border #E7E5E4, secondary amber #F59E0B), while
 * jh-theme.ts themeToCssVars() emits the same names from a theme pack
 * (border = preset border, secondary = slate #4A607A in the default
 * presets; on some live sites "secondary" has meant sage). Whichever
 * layer loads last wins. Rule until the rename lands: a component must
 * not depend on --jh-secondary meaning a specific hue, and theme packs
 * are the authority for --jh-border inside themed surfaces.
 */
export const JH_LEGACY_TOKEN_COLLISIONS = [
  {
    name: '--jh-border',
    previewValue: 'theme.ts palette.border (Storybook preview decorator)',
    themePackValue: 'jh-theme.ts tokens.border (theme pack)',
    resolution:
      'Theme pack wins inside themed surfaces; rename the preview-only token to --jh-legacy-border in the phased token sweep, then delete it.',
  },
  {
    name: '--jh-secondary',
    previewValue: 'theme.ts palette.secondary (amber)',
    themePackValue: 'jh-theme.ts tokens.secondary (slate in default presets; sage on some live sites)',
    resolution:
      'Never rely on --jh-secondary for meaning or hue; use --jh-sage / --jh-cta semantic tokens. Rename preview token to --jh-legacy-secondary in the phased sweep.',
  },
] as const;

/**
 * CSS custom properties for the scale, ready for :root or a style prop.
 * Components consume these (Layer 2 semantics) plus the theme-pack
 * color tokens from jh-theme.ts (Layer 1 values a pack may change).
 */
export function scaleToCssVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(JH_SPACING)) {
    vars[`--jh-space-${key}`] = `${value}px`;
  }
  for (const [key, style] of Object.entries(JH_TYPE)) {
    const name = key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    vars[`--jh-text-${name}-size`] = `${style.size}px`;
    vars[`--jh-text-${name}-line-height`] = `${style.lineHeight}px`;
  }
  vars['--jh-font-display'] = JH_FONT_STACKS.display;
  vars['--jh-font-body'] = JH_FONT_STACKS.body;
  vars['--jh-target-min'] = `${JH_TOUCH.min}px`;
  vars['--jh-target-primary'] = `${JH_TOUCH.primary}px`;
  vars['--jh-icon-size'] = `${JH_TOUCH.icon}px`;
  vars['--jh-radius-control'] = `${JH_RADIUS.control}px`;
  vars['--jh-radius-card'] = `${JH_RADIUS.card}px`;
  vars['--jh-wizard-max-width'] = `${JH_GRID.wizardMaxWidth}px`;
  vars['--jh-gold-ink'] = JH_AA_TOKENS.goldInk;
  vars['--jh-font-kicker'] = JH_FONT_STACKS.body;
  return vars;
}
