// Self-contained theme packs (Brian, Dec 22 2026): ALL formatting items live
// inside one pack folder in each site's own repo, e.g. the blog repo's
// src/themes/<pack-id>/ { manifest.json, tokens.ts, theme.css, assets/ }.
// Admin only selects the active pack / A/B split — Admin holds no formatting.
// Adding a theme = drop in a new pack folder, zero component edits.
// This file is the Storybook mock of the four Blog packs; the same manifest
// shape is what each site would ship in its own repo.

export interface ThemePackColors {
  page: string; primary: string; primaryDark: string; ink: string;
  card: string; pale: string; border: string;
  /** Accent used as TEXT (kickers, links) — must pass AA on card/page. */
  accent: string;
  /** Accent used as a FILL (CTA buttons, pills) with onAccent text on it. */
  accentFill: string; onAccent: string; onPrimary: string;
  title: string; meta: string; lines: string;
  headerBg: string; headerText: string; subline: string; logoTile: string;
  footerBg: string; footerText: string; footerHeading: string;
  gold: string;
}

export interface ThemePack {
  id: string;
  name: string;
  version: string;
  site: string;
  /** Where the pack lives in the site's own repo. */
  path: string;
  description: string;
  files: string[];
  colors: ThemePackColors;
  typography: {
    headingFamily: string; bodyFamily: string;
    heroSize: string; titleSize: string; bodySize: string; metaSize: string;
    headingWeight: number; bodyWeight: number; boldWeight: number;
    headingLineHeight: number; bodyLineHeight: number; letterSpacing: string;
  };
  spacing: { scale: string; cardPadding: string; sectionGap: string; density: string };
  radii: { card: string; pill: string; panel: string; input: string };
  shadows: { card: string; raised: string };
  borders: { width: string; style: string };
  buttons: string; cards: string; header: string; footer: string;
  iconStyle: string; motion: string; breakpoints: string;
  /** Honest notes, e.g. AA fixes vs the source option. */
  notes: string[];
}

const packFiles = ['manifest.json', 'tokens.ts', 'theme.css', 'assets/compass.svg', 'assets/hero-treatment.css'];

export const blogThemePacks: ThemePack[] = [
  {
    id: 'sage-editorial',
    name: 'Sage Editorial',
    version: '1.0.0',
    site: 'Blog',
    path: 'blog repo · src/themes/sage-editorial/',
    description: 'Current v2 feel (options2.md The Feel, Home Option 15): editorial journal, sage and burnt-orange on white, DM Serif headlines.',
    files: packFiles,
    colors: {
      page: '#F5F7F6', primary: '#446B54', primaryDark: '#3B5E49', ink: '#17352A',
      card: '#FFFFFF', pale: '#F5F9F6', border: '#C9DCCF',
      accent: '#C75109', accentFill: '#C75109', onAccent: '#FFFFFF', onPrimary: '#FFFFFF',
      title: '#18261E', meta: '#5B6B62', lines: '#E8EFEA',
      headerBg: '#FFFFFF', headerText: '#18261E', subline: '#C75109', logoTile: '#17352A',
      footerBg: '#FFFFFF', footerText: '#18261E', footerHeading: '#446B54',
      gold: '#D4AF37',
    },
    typography: {
      headingFamily: "'DM Serif Display', Georgia, serif", bodyFamily: "'DM Sans', system-ui, sans-serif",
      heroSize: '64px', titleSize: '44px', bodySize: '17px', metaSize: '14px',
      headingWeight: 400, bodyWeight: 400, boldWeight: 700,
      headingLineHeight: 1.02, bodyLineHeight: 1.6, letterSpacing: '0',
    },
    spacing: { scale: '4 / 8 / 12 / 18 / 24 / 28 / 40', cardPadding: '24px', sectionGap: '28px', density: 'Comfortable' },
    radii: { card: '20px', pill: '26px', panel: '16px', input: '12px' },
    shadows: { card: 'None — border only', raised: '0 12px 32px rgba(23,53,42,.14)' },
    borders: { width: '1px', style: 'Solid sage-tinted' },
    buttons: 'Pill, sage primary / burnt-orange CTA, white bold text',
    cards: 'White, 20px radius, 1px sage border, no shadow',
    header: 'White bar, dark-square compass logo, orange active underline',
    footer: 'White, 3px sage top rule, sage column headings',
    iconStyle: 'Material Symbols filled, sage, 24px',
    motion: '160ms ease on hover; respects prefers-reduced-motion',
    breakpoints: 'Desktop ≥1021 · iPad 641–1020 · Phone ≤640',
    notes: ['Burnt-orange #C75109 on pale sage is 4.29:1 — large/bold only, never small text on pale. On white it is 4.56:1 (AA).'],
  },
  {
    id: 'navy-lime',
    name: 'Navy Lime',
    version: '0.1.0',
    site: 'Blog',
    path: 'blog repo · src/themes/navy-lime/',
    description: 'Option 13 palette disciplined to AA: navy bar, lime compass and CTA, cream hero — same layout and content, tokens only.',
    files: packFiles,
    colors: {
      page: '#FFF7E0', primary: '#102A4C', primaryDark: '#0B1F3A', ink: '#071630',
      card: '#FFFFFF', pale: '#EFF6D6', border: '#C3D69B',
      accent: '#446B04', accentFill: '#B8E62E', onAccent: '#0B1F3A', onPrimary: '#FFFFFF',
      title: '#0B1F3A', meta: '#3D4D66', lines: '#E3EBC8',
      headerBg: '#0B1F3A', headerText: '#FFFFFF', subline: '#B8E62E', logoTile: '#B8E62E',
      footerBg: '#0B1F3A', footerText: '#FFFFFF', footerHeading: '#B8E62E',
      gold: '#B8E62E',
    },
    typography: {
      headingFamily: "'DM Sans', system-ui, sans-serif", bodyFamily: "'DM Sans', system-ui, sans-serif",
      heroSize: '60px', titleSize: '42px', bodySize: '17px', metaSize: '14px',
      headingWeight: 800, bodyWeight: 400, boldWeight: 800,
      headingLineHeight: 1.05, bodyLineHeight: 1.6, letterSpacing: '-0.01em',
    },
    spacing: { scale: '4 / 8 / 12 / 18 / 24 / 28 / 40', cardPadding: '24px', sectionGap: '28px', density: 'Comfortable' },
    radii: { card: '16px', pill: '999px', panel: '14px', input: '10px' },
    shadows: { card: '0 2px 10px rgba(11,31,58,.10)', raised: '0 14px 34px rgba(11,31,58,.20)' },
    borders: { width: '1px', style: 'Solid lime-tinted' },
    buttons: 'Full pill, bright-lime CTA with navy text, navy primary with white text',
    cards: 'White on cream, 16px radius, soft navy shadow, lime category pills with navy text',
    header: 'Navy bar, lime compass tile, white links, lime Start Hunting pill',
    footer: 'Navy, white text, lime column headings',
    iconStyle: 'Material Symbols filled, navy, 24px',
    motion: '140ms ease-out on hover; respects prefers-reduced-motion',
    breakpoints: 'Desktop ≥1021 · iPad 641–1020 · Phone ≤640',
    notes: [
      'AA fix: raw lime #B8E62E as text on white is 1.46:1 (fails everything). Lime is fill-only with navy text on it (11.32:1).',
      'AA fix: lime-as-text (kickers, Read More) darkened to #446B04 — 6.27:1 on white, 5.62:1 on pale.',
      'AA fix: white text on a lime CTA (Option 13) is 1.46:1 — replaced with navy text on lime.',
    ],
  },
  {
    id: 'dark-slate',
    name: 'Dark Slate',
    version: '0.1.0',
    site: 'Blog',
    path: 'blog repo · src/themes/dark-slate/',
    description: 'The Admin dark-slate look brought to the Blog: slate surfaces, light sage, warm orange fire accent. Night reading.',
    files: packFiles,
    colors: {
      page: '#0F172A', primary: '#A7C48A', primaryDark: '#7BA05B', ink: '#020617',
      card: '#1E293B', pale: '#16213A', border: '#475569',
      accent: '#F59E6C', accentFill: '#F97316', onAccent: '#1A0E02', onPrimary: '#0F172A',
      title: '#F1F5F9', meta: '#CBD5E1', lines: '#334155',
      headerBg: '#020617', headerText: '#F1F5F9', subline: '#F59E6C', logoTile: '#1E293B',
      footerBg: '#020617', footerText: '#F1F5F9', footerHeading: '#A7C48A',
      gold: '#D4AF37',
    },
    typography: {
      headingFamily: "'DM Serif Display', Georgia, serif", bodyFamily: "'DM Sans', system-ui, sans-serif",
      heroSize: '62px', titleSize: '44px', bodySize: '17px', metaSize: '14px',
      headingWeight: 400, bodyWeight: 400, boldWeight: 700,
      headingLineHeight: 1.04, bodyLineHeight: 1.65, letterSpacing: '0',
    },
    spacing: { scale: '4 / 8 / 12 / 18 / 24 / 28 / 40', cardPadding: '24px', sectionGap: '28px', density: 'Comfortable' },
    radii: { card: '18px', pill: '26px', panel: '14px', input: '12px' },
    shadows: { card: '0 4px 18px rgba(0,0,0,.35)', raised: '0 16px 40px rgba(0,0,0,.5)' },
    borders: { width: '1px', style: 'Solid slate' },
    buttons: 'Pill, light-sage primary with dark text, orange CTA with near-black text',
    cards: 'Slate #1E293B on #0F172A page, 18px radius, deep shadow',
    header: 'Near-black slate bar, light text, orange subline',
    footer: 'Near-black slate, light-sage column headings',
    iconStyle: 'Material Symbols filled, light sage, 24px',
    motion: '180ms ease on hover; respects prefers-reduced-motion',
    breakpoints: 'Desktop ≥1021 · iPad 641–1020 · Phone ≤640',
    notes: [
      'AA fix: sage #446B54 on slate card is under 3:1 — primary lightened to #A7C48A (7.60:1 on card) with dark text on fills.',
      'AA fix: burnt-orange #C75109 on slate is under 4.5:1 — accent text lightened to #F59E6C (6.96:1 on card).',
    ],
  },
  {
    id: 'high-contrast-trail',
    name: 'High Contrast Trail',
    version: '0.1.0',
    site: 'Blog',
    path: 'blog repo · src/themes/high-contrast-trail/',
    description: 'On-brand accessibility pack: deep sage and dark burnt-orange on pure white, thick borders, bigger type, hard offset shadows. Built for low vision and bright-sunlight iPad reading — every text pair clears 6:1.',
    files: packFiles,
    colors: {
      page: '#FFFFFF', primary: '#1F4D2E', primaryDark: '#163A22', ink: '#0B2415',
      card: '#FFFFFF', pale: '#EAF3EC', border: '#111111',
      accent: '#9A3B06', accentFill: '#9A3B06', onAccent: '#FFFFFF', onPrimary: '#FFFFFF',
      title: '#111111', meta: '#333333', lines: '#111111',
      headerBg: '#FFFFFF', headerText: '#111111', subline: '#9A3B06', logoTile: '#0B2415',
      footerBg: '#FFFFFF', footerText: '#111111', footerHeading: '#1F4D2E',
      gold: '#8A6D1F',
    },
    typography: {
      headingFamily: "'DM Serif Display', Georgia, serif", bodyFamily: "'DM Sans', system-ui, sans-serif",
      heroSize: '68px', titleSize: '48px', bodySize: '19px', metaSize: '16px',
      headingWeight: 400, bodyWeight: 500, boldWeight: 800,
      headingLineHeight: 1.05, bodyLineHeight: 1.7, letterSpacing: '0.005em',
    },
    spacing: { scale: '6 / 12 / 18 / 24 / 32 / 40 / 56', cardPadding: '32px', sectionGap: '36px', density: 'Spacious' },
    radii: { card: '8px', pill: '12px', panel: '8px', input: '8px' },
    shadows: { card: '6px 6px 0 #111111', raised: '8px 8px 0 #111111' },
    borders: { width: '2px', style: 'Solid near-black' },
    buttons: '12px radius, deep-sage primary / dark-orange CTA, white extra-bold text, 52px tall',
    cards: 'White, 2px near-black border, 8px radius, hard offset shadow',
    header: 'White bar, 2px bottom border, dark-square compass logo',
    footer: 'White, 3px near-black top rule, deep-sage column headings',
    iconStyle: 'Material Symbols filled, deep sage, 28px',
    motion: 'None by default — instant state changes, reduced-motion safe',
    breakpoints: 'Desktop ≥1021 · iPad 641–1020 · Phone ≤640',
    notes: ['Every text/background pair in this pack is ≥6.17:1 — past AA, most past AAA (7:1).'],
  },
];

function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const channel = (i: number) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

/** WCAG contrast ratio between two hex colors, e.g. 4.56. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

export interface ContrastPair { label: string; fg: string; bg: string; ratio: number; }

export function packContrastPairs(pack: ThemePack): ContrastPair[] {
  const c = pack.colors;
  const pairs: Array<[string, string, string]> = [
    ['Title on Card', c.title, c.card],
    ['Title on Page', c.title, c.page],
    ['Meta on Card', c.meta, c.card],
    ['Primary on Card', c.primary, c.card],
    ['Primary on Pale', c.primary, c.pale],
    ['Text on Primary Fill', c.onPrimary, c.primary],
    ['Accent Text on Card', c.accent, c.card],
    ['Accent Text on Pale', c.accent, c.pale],
    ['Text on Accent Fill', c.onAccent, c.accentFill],
    ['Header Text on Header', c.headerText, c.headerBg],
    ['White on Ink', '#FFFFFF', c.ink],
  ];
  return pairs.map(([label, fg, bg]) => ({ label, fg, bg, ratio: contrastRatio(fg, bg) }));
}
