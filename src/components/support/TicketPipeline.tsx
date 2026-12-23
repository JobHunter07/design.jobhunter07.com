import { useState, type CSSProperties, type ReactNode } from 'react';

/* Ticket Pipeline mock (Brian go-ahead Dec 22, 2026, mock first).
 * Visual direction: Brian's 7 Gemini reference screenshots (Dec 22,
 * 10:22 PM ET), saved in JobHunter07/tickets change assets
 * design-reference-gemini-dec22/. Spec wins divergences: subline
 * SUPPORT.JOBHUNTER07.COM, 8 types, email preferred/no phone, public
 * one-thing-per-screen wizard (modal = admin/quick variant), admin
 * lanes + top stats + score, settings all configurable, tracking page.
 * Public submit wizard + reporter tracking + Brian admin dashboard,
 * ticket detail, and settings. Rules and baseline defaults come from
 * the approved triage strategy in JobHunter07/tickets: hard gates first,
 * then a 0-100 score with breakdown, most unique people first inside a
 * severity, 48-hour first-reply clock, 14-day reopen window, and every
 * rule configurable in settings. Sample data only; Ticket #1 is the
 * first real ticket (Benjamin, LinkedIn DM, first name only). */

/* Gemini #4 theme system (Brian Dec 22, 2026 10:52 PM ET): PRESET_THEMES
 * Balanced Stone / Sage Trailhead / Slate Dispatch / Dark + custom themes
 * from the 3-step Theme Maker. One token model shared with the Support
 * app (JobHunter07/tickets src/theme.js), liftable to every site:
 * canvas card recessed border ink muted | cta secondary sage ochre plum
 * + radius 10-26. Components consume --jh-* CSS variables only; the
 * --sp-* vars alias them. Admin sets the public/guest default theme;
 * each user picks their own in Settings -> Theme (per-user preference
 * wins over the admin default; all-sites rollout is its own OpenSpec). */
export type ThemeTokenKey = 'canvas' | 'card' | 'recessed' | 'border'
  | 'ink' | 'muted' | 'cta' | 'secondary' | 'sage' | 'ochre' | 'plum';
export type ThemeTokens = Record<ThemeTokenKey, string>;
export const THEME_TOKEN_KEYS: ThemeTokenKey[] = ['canvas', 'card',
  'recessed', 'border', 'ink', 'muted', 'cta', 'secondary', 'sage',
  'ochre', 'plum'];
export interface PresetTheme {
  label: string; radius: number; tokens: ThemeTokens; darkTokens: ThemeTokens;
}
export const PRESET_THEMES: Record<string, PresetTheme> = {
  'balanced-stone': {
    label: 'Balanced Stone', radius: 20,
    tokens: { canvas: '#F7F6F3', card: '#FFFFFF', recessed: '#F1EFEA',
      border: '#E2DFD9', ink: '#1C1B19', muted: '#5C5954', cta: '#C75109',
      secondary: '#4A607A', sage: '#446B54', ochre: '#B57A1C', plum: '#6E5873' },
    darkTokens: { canvas: '#161615', card: '#22211F', recessed: '#2A2926',
      border: '#3A3833', ink: '#F4F1EA', muted: '#C9C4BA', cta: '#C75109',
      secondary: '#A9BED6', sage: '#9DBFA8', ochre: '#E3B76B', plum: '#CBB3D6' },
  },
  'sage-trailhead': {
    label: 'Sage Trailhead', radius: 20,
    tokens: { canvas: '#F5F7F6', card: '#FFFFFF', recessed: '#F5F9F6',
      border: '#C9DCCF', ink: '#18261E', muted: '#5B6B62', cta: '#C75109',
      secondary: '#4A607A', sage: '#446B54', ochre: '#B57A1C', plum: '#6E5873' },
    darkTokens: { canvas: '#121A15', card: '#1C2820', recessed: '#223128',
      border: '#33463A', ink: '#EDF3EE', muted: '#B4C2B8', cta: '#C75109',
      secondary: '#A9BED6', sage: '#9DBFA8', ochre: '#E3B76B', plum: '#CBB3D6' },
  },
  'slate-dispatch': {
    label: 'Slate Dispatch', radius: 16,
    tokens: { canvas: '#F3F5F7', card: '#FFFFFF', recessed: '#E9EEF2',
      border: '#CFD8E0', ink: '#172029', muted: '#536270', cta: '#C75109',
      secondary: '#3B5875', sage: '#446B54', ochre: '#B57A1C', plum: '#5C5373' },
    darkTokens: { canvas: '#10161C', card: '#18222B', recessed: '#1F2C37',
      border: '#31424F', ink: '#EBF1F5', muted: '#B2C0CA', cta: '#C75109',
      secondary: '#9DB8CF', sage: '#9DBFA8', ochre: '#E3B76B', plum: '#B8AEC9' },
  },
  dark: {
    label: 'Dark', radius: 20,
    tokens: { canvas: '#161615', card: '#22211F', recessed: '#2A2926',
      border: '#3A3833', ink: '#F4F1EA', muted: '#C9C4BA', cta: '#C75109',
      secondary: '#A9BED6', sage: '#9DBFA8', ochre: '#E3B76B', plum: '#CBB3D6' },
    darkTokens: { canvas: '#161615', card: '#22211F', recessed: '#2A2926',
      border: '#3A3833', ink: '#F4F1EA', muted: '#C9C4BA', cta: '#C75109',
      secondary: '#A9BED6', sage: '#9DBFA8', ochre: '#E3B76B', plum: '#CBB3D6' },
  },
};
const LEGACY_PALETTES: Record<string, string> = {
  gemini: 'sage-trailhead', neutral: 'balanced-stone',
  sage: 'sage-trailhead', cream: 'balanced-stone', contrast: 'dark',
};

export interface SupportThemeOptions {
  preset?: string;
  palette?: string;
  customTokens?: Partial<ThemeTokens>;
  mode?: 'light' | 'dark';
  radius?: number;
  density?: 'comfortable' | 'compact';
  font?: 'serif-sans' | 'sans' | 'serif';
}

const FONT_PAIRINGS: Record<string, { heading: string; body: string }> = {
  'serif-sans': { heading: "'DM Serif Display', Georgia, serif", body: "'DM Sans', system-ui, sans-serif" },
  sans: { heading: "'DM Sans', system-ui, sans-serif", body: "'DM Sans', system-ui, sans-serif" },
  serif: { heading: "'DM Serif Display', Georgia, serif", body: "Georgia, 'Times New Roman', serif" },
};

export interface SupportColorProps {
  colorPage?: string; colorCard?: string; colorRecessed?: string; colorBorder?: string;
  colorInk?: string; colorMeta?: string; colorCta?: string; colorSage?: string;
  colorSlate?: string; colorOchre?: string; colorPlum?: string; colorStone?: string;
  colorDeep?: string; colorTint?: string; colorCream?: string;
  colorDanger?: string; colorWarn?: string;
  laneNow?: string; laneNext?: string; laneLater?: string; laneWatch?: string;
  laneAdminHelp?: string; laneWaitingOnUser?: string;
  typeBug?: string; typePrivacy?: string; typeAccount?: string; typeBilling?: string;
  typeMatching?: string; typeFeature?: string; typeQuestion?: string; typeInternal?: string;
}
const COLOR_PROP_TOKENS: Partial<Record<keyof SupportColorProps, ThemeTokenKey>> = {
  colorPage: 'canvas', colorCard: 'card', colorRecessed: 'recessed',
  colorBorder: 'border', colorInk: 'ink', colorMeta: 'muted',
  colorCta: 'cta', colorSage: 'sage', colorSlate: 'secondary',
  colorOchre: 'ochre', colorPlum: 'plum',
};

/* Contrast: a warning, never a refusal — same rule as the app. */
function luminance(hex: string): number {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
export function themeContrastWarnings(t: ThemeTokens): string[] {
  const pairs: [string, string, string][] = [
    ['Ink on canvas', t.ink, t.canvas], ['Ink on card', t.ink, t.card],
    ['Muted on canvas', t.muted, t.canvas], ['Muted on card', t.muted, t.card],
    ['White on Primary CTA', '#FFFFFF', t.cta],
  ];
  return pairs.filter(([, fg, bg]) => contrastRatio(fg, bg) < 4.5)
    .map(([name, fg, bg]) => `${name} contrast is ${contrastRatio(fg, bg).toFixed(2)}:1 (below 4.5:1) — hard to read.`);
}
function mix(a: string, b: string, t: number): string {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t)
    .toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function resolvePreset(options: SupportThemeOptions = {}): PresetTheme {
  const id = options.preset
    ?? (options.palette ? (PRESET_THEMES[options.palette]
      ? options.palette : LEGACY_PALETTES[options.palette]) : undefined)
    ?? 'balanced-stone';
  return PRESET_THEMES[id] ?? PRESET_THEMES['balanced-stone'];
}

export function themeVars(options: SupportThemeOptions & SupportColorProps = {}): CSSProperties {
  const preset = resolvePreset(options);
  const base = options.mode === 'dark' ? preset.darkTokens : preset.tokens;
  const tokens: ThemeTokens = { ...base, ...options.customTokens };
  for (const [prop, token] of Object.entries(COLOR_PROP_TOKENS)) {
    const value = options[prop as keyof SupportColorProps];
    if (value && token) tokens[token] = value;
  }
  const fonts = FONT_PAIRINGS[options.font ?? 'serif-sans'];
  const compact = options.density === 'compact';
  const dark = luminance(tokens.canvas) < 0.18;
  const vars: Record<string, string> = {
    '--jh-radius': `${options.radius ?? preset.radius}px`,
    '--sp-radius': 'var(--jh-radius)',
    '--sp-page-pad': compact ? '16px' : '28px',
    '--sp-card-pad': compact ? '14px' : '22px',
    '--sp-font-heading': fonts.heading,
    '--sp-font-body': fonts.body,
    // Derived tones, computed from the 11 tokens (custom themes included).
    '--sp-deep': mix(tokens.sage, tokens.ink, 0.45),
    '--sp-tint': tokens.recessed,
    '--sp-cream': tokens.canvas,
    '--sp-onAccent': '#FFFFFF',
    '--sp-danger': dark ? '#F0A0A0' : '#B3261E',
    '--sp-dangerBg': dark ? '#4A2320' : '#FDECEC',
    '--sp-warn': dark ? tokens.ochre : '#8A5A12',
    '--sp-warnBg': dark ? '#3D3220' : '#FBF0D9',
    '--sp-riskBg': dark ? '#3A2A1E' : '#FDF1E7',
    '--sp-seg2': mix(tokens.sage, tokens.card, 0.35),
    '--sp-seg4': tokens.ochre,
    '--sp-seg5': tokens.sage,
    '--sp-stone': tokens.muted,
    '--sp-laneNow': tokens.sage, '--sp-laneNext': tokens.secondary,
    '--sp-laneLater': tokens.muted, '--sp-laneWatch': tokens.plum,
    '--sp-laneAdminHelp': tokens.cta, '--sp-laneWaitingOnUser': tokens.ochre,
    '--sp-typeBug': tokens.cta, '--sp-typePrivacy': tokens.plum,
    '--sp-typeAccount': tokens.secondary, '--sp-typeBilling': tokens.ochre,
    '--sp-typeMatching': tokens.sage, '--sp-typeFeature': tokens.muted,
    '--sp-typeQuestion': mix(tokens.sage, tokens.secondary, 0.5),
    '--sp-typeInternal': tokens.ink,
  };
  for (const key of THEME_TOKEN_KEYS) vars[`--jh-${key}`] = tokens[key];
  // Existing --sp-* component vars alias the --jh-* tokens.
  vars['--sp-page'] = 'var(--jh-canvas)';
  vars['--sp-card'] = 'var(--jh-card)';
  vars['--sp-border'] = 'var(--jh-border)';
  vars['--sp-pale'] = 'var(--jh-recessed)';
  vars['--sp-sage'] = 'var(--jh-sage)';
  vars['--sp-orange'] = 'var(--jh-cta)';
  vars['--sp-title'] = 'var(--jh-ink)';
  vars['--sp-meta'] = 'var(--jh-muted)';
  vars['--sp-slate'] = 'var(--jh-secondary)';
  vars['--sp-ochre'] = 'var(--jh-ochre)';
  vars['--sp-plum'] = 'var(--jh-plum)';
  for (const [prop, value] of Object.entries(options)) {
    if (value && prop in COLOR_PROP_TOKENS === false
      && /^(lane|type|color)/.test(prop)) {
      vars[`--sp-${prop.replace(/^(lane|type|color)/, (m) => m === 'color' ? '' : m)}`] = value as string;
    }
  }
  return vars as CSSProperties;
}

const PAGE_BG = 'var(--sp-page)';
const CARD = 'var(--sp-card)';
const CARD_BORDER = 'var(--sp-border)';
const PALE = 'var(--sp-pale)';
const SAGE = 'var(--sp-sage)';
const ORANGE = 'var(--sp-orange)';
const TITLE = 'var(--sp-title)';
const META = 'var(--sp-meta)';
const DEEP = 'var(--sp-deep)';
const SAGE_TINT = 'var(--sp-tint)';
const CREAM = 'var(--sp-cream)';
const ON_ACCENT = 'var(--sp-onAccent)';
const RED = 'var(--sp-danger)';
const RED_BG = 'var(--sp-dangerBg)';
const AMBER = 'var(--sp-warn)';
const AMBER_BG = 'var(--sp-warnBg)';
const GREEN_BG = PALE;

const font = 'var(--sp-font-body)';
const serif = 'var(--sp-font-heading)';

const page: CSSProperties = {
  background: PAGE_BG, color: TITLE, fontFamily: font,
  padding: 'var(--sp-page-pad)', boxSizing: 'border-box', minHeight: '100%',
};
const card: CSSProperties = {
  background: CARD, border: `1px solid ${CARD_BORDER}`,
  borderRadius: 'var(--sp-radius)', padding: 'var(--sp-card-pad)', boxSizing: 'border-box',
};
const h1: CSSProperties = { fontFamily: serif, fontSize: 32, margin: '0 0 6px', lineHeight: 1.15, color: TITLE };
const h2: CSSProperties = { fontFamily: serif, fontSize: 21, margin: '0 0 10px', color: TITLE };
const muted: CSSProperties = { color: META };
const label: CSSProperties = { display: 'block', fontWeight: 700, margin: '16px 0 6px' };
const input: CSSProperties = {
  width: '100%', padding: '12px 14px', borderRadius: 10, fontSize: 16,
  border: `1px solid ${CARD_BORDER}`, boxSizing: 'border-box', fontFamily: font,
  background: CARD, color: TITLE,
};
const primaryBtn: CSSProperties = {
  padding: '13px 26px', borderRadius: 10, border: 'none', cursor: 'pointer',
  background: ORANGE, color: ON_ACCENT, fontWeight: 700, fontSize: 16, fontFamily: font,
};
const ghostBtn: CSSProperties = {
  padding: '12px 20px', borderRadius: 10, cursor: 'pointer', fontFamily: font,
  border: `1px solid ${CARD_BORDER}`, background: CARD, color: TITLE,
  fontWeight: 600, fontSize: 15,
};

function CompassMark() {
  return (
    <span aria-hidden="true" style={{
      width: 44, height: 44, borderRadius: 10, background: DEEP, flex: 'none',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg viewBox="0 0 24 24" width="28" height="28">
        <circle cx="12" cy="12" r="9" fill="none" stroke={CREAM} strokeWidth="1.6" />
        <polygon points="12,4.5 14.6,12 12,19.5 9.4,12" fill="var(--jh-secondary)" />
        <polygon points="4.5,12 12,9.4 19.5,12 12,14.6" fill={CREAM} opacity="0.85" />
        <circle cx="12" cy="12" r="1.7" fill={DEEP} />
      </svg>
    </span>
  );
}

export function SupportLockup({ subline }: { subline: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 22 }}>
      <CompassMark />
      <div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 22, lineHeight: 1.1 }}>JobHunter07</div>
        <div style={{ color: ORANGE, fontSize: 11.5, fontWeight: 800, letterSpacing: 1.2 }}>{subline}</div>
      </div>
    </div>
  );
}

function Pill({ children, bg, fg }: { children: ReactNode; bg: string; fg: string }) {
  return (
    <span style={{
      display: 'inline-block', padding: '2px 9px', borderRadius: 999,
      background: bg, color: fg, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

function SeverityPill({ sev }: { sev: string }) {
  if (sev === 'P0') return <Pill bg={RED} fg={ON_ACCENT}>P0 · Harm Now</Pill>;
  if (sev === 'P1') return <Pill bg={RED_BG} fg={RED}>P1 · Blocked</Pill>;
  if (sev === 'P2') return <Pill bg={AMBER_BG} fg={AMBER}>P2 · Degraded</Pill>;
  return <Pill bg={SAGE_TINT} fg={DEEP}>P3 · Minor</Pill>;
}


/* Material Symbols Outlined, inline SVG paths (no network font). */
const ICON_PATHS: Record<string, string> = {
  search: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  check_circle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  send: 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z',
  schedule: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  flag: 'M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z',
  label: 'M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16zM6.5 8C5.67 8 5 7.33 5 6.5S5.67 5 6.5 5 8 5.67 8 6.5 7.33 8 6.5 8z',
  explore: 'M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1 1.1-.49 1.1-1.1-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z',
  add_box: 'M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z',
  arrow_forward: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  bolt: 'M7 2v11h3v9l7-12h-4l4-8z',
  visibility: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  chat_bubble: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  work: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-2 .89-2 2v11c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z',
  mail: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
  web: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4c.83 1.2 1.48 2.53 1.91 3.94h-3.82C10.52 6.53 11.17 5.2 12 4zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.91-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 20c-.83-1.2-1.48-2.53-1.91-3.94h3.82c-.43 1.41-1.08 2.74-1.91 3.94zm2.34-6H9.66c-.09-.66-.16-1.32-.16-2 0-.68.06-1.34.14-2h4.72c.08.66.14 1.32.14 2 0 .68-.06 1.34-.14 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.66-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  chevron_left: 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  chevron_right: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  settings: 'M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.1c-.13.21-.08.47.12.61l2.03 1.58c-.05.3-.09.62-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
};

export function Icon({ name, size = 20 }: { name: keyof typeof ICON_PATHS; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"
      style={{ fill: 'currentColor', flex: 'none', verticalAlign: '-4px' }}>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

export function Toast({ message }: { message: string }) {
  return (
    <div role="status" style={{
      position: 'fixed', left: '50%', bottom: 26, transform: 'translateX(-50%)',
      background: DEEP, color: CREAM, borderRadius: 999, padding: '13px 22px',
      display: 'flex', gap: 10, alignItems: 'center', fontWeight: 700, fontSize: 15,
      boxShadow: '0 16px 40px rgba(24, 38, 30, 0.35)', zIndex: 10, maxWidth: '92vw',
    }}>
      <Icon name="check_circle" /> {message}
    </div>
  );
}

/* ---------------- Sample data ---------------- */

export interface ScorePart { name: string; got: number; max: number }
export interface SampleTicket {
  id: number; title: string; type: string; sev: string; source: string;
  people: number; score: number; clock: string; clockState: 'ok' | 'risk' | 'breach' | 'paused';
  parts: ScorePart[]; note?: string;
}

const parts = (people: number, velocity: number, age: number, journey: number, quick: number, conf: number): ScorePart[] => [
  { name: 'People Affected', got: people, max: 40 },
  { name: 'Velocity', got: velocity, max: 15 },
  { name: 'Age / Clock', got: age, max: 15 },
  { name: 'Journey Value', got: journey, max: 15 },
  { name: 'Quick Win', got: quick, max: 10 },
  { name: 'Confidence', got: conf, max: 5 },
];

export const TICKET_ONE: SampleTicket = {
  id: 1, title: 'Bounty Landing Promise Cards: Near-White Text On White Cards',
  type: 'Bug', sev: 'P2', source: 'LinkedIn DM', people: 1, score: 34,
  clock: 'First Reply In 4h 12m', clockState: 'ok',
  parts: parts(4, 3, 2, 10, 10, 5),
  note: 'Quick-Win Slot · Contrast Fix, Under 1 Hour',
};

const NOW: SampleTicket[] = [
  {
    id: 2, title: 'Sign-In Loop After Changing Password On Hunt', type: 'Account', sev: 'P1',
    source: 'Public Form', people: 9, score: 72, clock: 'First Reply Due In 6h', clockState: 'risk',
    parts: parts(26, 15, 5, 15, 6, 5), note: 'Velocity Spike · 5 New Reporters Today',
  },
  {
    id: 9, title: 'Need Posting Rejects A Valid Pay Range On Bounty', type: 'Bug', sev: 'P1',
    source: 'Public Form', people: 6, score: 63, clock: 'First Reply In 2h 40m', clockState: 'ok',
    parts: parts(26, 8, 5, 15, 6, 3), note: 'Blocks Talent Hunters Posting A Need',
  },
];
const NEXT: SampleTicket[] = [
  {
    id: 7, title: 'Wizard Step Overlaps The Continue Button On iPad', type: 'Bug', sev: 'P2',
    source: 'Clarity Signal', people: 22, score: 71, clock: 'First Reply In 9h 05m', clockState: 'ok',
    parts: parts(34, 8, 10, 10, 6, 3), note: 'Most People In P2 · Leads Its Severity',
  },
  {
    id: 10, title: 'Match Card Lists A Skill The Seeker Never Claimed', type: 'Matching', sev: 'P2',
    source: 'Public Form', people: 6, score: 66, clock: 'First Reply Due In 11h', clockState: 'risk',
    parts: parts(26, 15, 5, 15, 2, 3), note: 'Velocity Spike · Gate Or Scoring Change Admin Help',
  },
];
const LATER: SampleTicket[] = [
  {
    id: 11, title: 'Blog Post Source Link Lands On The Wrong Article', type: 'Bug', sev: 'P3',
    source: 'Slack', people: 2, score: 48, clock: 'First Reply In 1d 3h', clockState: 'ok',
    parts: parts(10, 3, 10, 10, 10, 5),
  },
  {
    id: 12, title: 'Slack Invite Link Expired On The Join Page', type: 'Bug', sev: 'P2',
    source: 'Public Form', people: 3, score: 45, clock: 'First Reply In 20h', clockState: 'ok',
    parts: parts(18, 3, 5, 10, 6, 3), note: 'Fix The Link Everywhere It Appears',
  },
];
const WATCH: SampleTicket[] = [
  TICKET_ONE,
  {
    id: 14, title: 'Email Digest When New Matches Land', type: 'Feature Request', sev: 'P3',
    source: 'Feedback Votes', people: 60, score: 38, clock: 'Votes, Not A Clock', clockState: 'ok',
    parts: parts(10, 8, 10, 5, 2, 3), note: '60 Votes · Nobody Blocked · Never Jumps P1',
  },
];
const ADMIN_HELP: SampleTicket[] = [
  {
    id: 5, title: 'Charged For Founding Member, No Access Yet', type: 'Billing', sev: 'P0',
    source: 'Public Form', people: 3, score: 68, clock: 'Brian Alerted · 38m Ago', clockState: 'risk',
    parts: parts(18, 15, 5, 15, 10, 5), note: 'Money Gate · Brian Approves Any Money Movement',
  },
  {
    id: 15, title: 'Delete My Account And All Of My Data', type: 'Privacy', sev: 'P1',
    source: 'Public Form', people: 1, score: 35, clock: 'Legal Clock · Day 1', clockState: 'ok',
    parts: parts(4, 3, 2, 15, 6, 5), note: 'Legal Gate · Ticket-Only, Nothing Public',
  },
];
const WAITING_ON_USER: SampleTicket[] = [
  {
    id: 16, title: 'Match Card Looks Wrong, Screenshot Asked For', type: 'Matching', sev: 'P2',
    source: 'X', people: 1, score: 24, clock: 'Clock Paused After Our Ask', clockState: 'paused',
    parts: parts(4, 3, 5, 10, 2, 0), note: 'One Clear Ask Sent · Two Nudges, Then Park',
  },
];

function ScoreBars({ ticket, compact }: { ticket: SampleTicket; compact?: boolean }) {
  return (
    <div>
      {ticket.parts.map((part) => (
        <div key={part.name} style={{
          display: 'grid', gridTemplateColumns: compact ? '104px 1fr 44px' : '150px 1fr 56px',
          gap: 8, alignItems: 'center', fontSize: compact ? 11.5 : 13.5, margin: '3px 0',
        }}>
          <span style={muted}>{part.name}</span>
          <span style={{ height: 8, borderRadius: 99, background: PALE, border: `1px solid ${CARD_BORDER}`, overflow: 'hidden' }}>
            <span style={{
              display: 'block', height: '100%', width: `${(part.got / part.max) * 100}%`,
              background: part.got / part.max >= 0.65 ? SAGE : 'var(--jh-secondary)',
            }} />
          </span>
          <span style={{ fontWeight: 700, textAlign: 'right' }}>{part.got}/{part.max}</span>
        </div>
      ))}
    </div>
  );
}

function clockColor(state: SampleTicket['clockState']) {
  if (state === 'breach') return RED;
  if (state === 'risk') return AMBER;
  if (state === 'paused') return META;
  return SAGE;
}

/* ---------------- Public submit wizard: one thing per screen ---------------- */

export type WizardStep = 'who' | 'type' | 'what' | 'tell-once' | 'done';
const STEP_ORDER: WizardStep[] = ['who', 'type', 'what', 'tell-once', 'done'];
const STEP_NAMES: Record<WizardStep, string> = {
  who: 'Who Are You', type: 'What Kind Of Request', what: 'What Happened',
  'tell-once': 'Tell Us Once', done: 'Track It Live',
};

const TICKET_TYPES = [
  { name: 'Bug', plain: 'Something is broken or looks wrong.' },
  { name: 'Account', plain: 'Sign-in, password, or your profile.' },
  { name: 'Billing', plain: 'Charges, plans, or a refund.' },
  { name: 'Matching', plain: 'Match cards, gates, or fit score.' },
  { name: 'Feature Request', plain: 'An idea that would help you.' },
  { name: 'Question', plain: 'How do I do something?' },
  { name: 'Internal', plain: 'Brian or Tom filed this one.' },
  { name: 'Privacy', plain: 'Your data, deletion, or safety.' },
];

const CONTACT_METHODS = [
  { name: 'Email', plain: 'Preferred. Fastest updates, straight to your inbox.' },
  { name: 'LinkedIn', plain: 'We reply in the same LinkedIn thread.' },
  { name: 'X', plain: 'We reply in the same X thread.' },
  { name: 'Slack', plain: 'We reply in the JobHunter07 Slack.' },
];

function WizardShell({ step, theme, device = 'desktop', children }: { step: WizardStep; theme?: SupportThemeOptions; device?: 'desktop' | 'phone'; children: ReactNode }) {
  const idx = STEP_ORDER.indexOf(step);
  return (
    <div style={{ ...page, ...themeVars(theme) }}>
      <div style={{ maxWidth: device === 'phone' ? 390 : 640, margin: '0 auto', transition: 'max-width 200ms ease' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM" />
        <div aria-label={`Step ${idx + 1} of 5: ${STEP_NAMES[step]}`}
          style={{ display: 'flex', gap: 8, marginBottom: 18, alignItems: 'center' }}>
          {STEP_ORDER.map((s, i) => (
            <span key={s} style={{
              width: i === idx ? 26 : 10, height: 10, borderRadius: 99,
              background: i <= idx ? ORANGE : SAGE_TINT, transition: 'width 160ms ease',
            }} />
          ))}
        </div>
        <p style={{ ...muted, fontWeight: 700, margin: '0 0 4px', fontSize: 13, letterSpacing: 0.5 }}>
          STEP {idx + 1} OF 5 · {STEP_NAMES[step].toUpperCase()}
        </p>
        {children}
        <p style={{ ...muted, fontSize: 13.5, marginTop: 18 }}>
          A human reads every ticket. First reply within 48 hours, and you can
          watch it move the whole way.
        </p>
        <SupportFooter />
      </div>
    </div>
  );
}

export function SubmitWizard({ step: startStep = 'who', theme, preset, palette, mode, radius, density, font, ...colorProps }: { step?: WizardStep; theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const [step, setStep] = useState<WizardStep>(startStep);
  const [contact, setContact] = useState('Email');
  const [type, setType] = useState('Bug');
  const [site, setSite] = useState('Bounty');
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop');
  const idx = STEP_ORDER.indexOf(step);
  const next = () => setStep(STEP_ORDER[Math.min(idx + 1, STEP_ORDER.length - 1)]);
  const back = () => setStep(STEP_ORDER[Math.max(idx - 1, 0)]);

  const choiceCard = (selected: boolean): CSSProperties => ({
    textAlign: 'left', width: '100%', padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
    fontFamily: font, boxSizing: 'border-box',
    border: `2px solid ${selected ? 'var(--jh-secondary)' : CARD_BORDER}`,
    background: selected ? CREAM : CARD, color: TITLE,
  });

  return (
    <WizardShell step={step} device={device} theme={{ preset, palette, mode, radius, density, font, ...theme, ...colorProps }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {(['desktop', 'phone'] as const).map((d) => (
          <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}
            style={{
              ...ghostBtn, padding: '7px 16px', borderRadius: 999, fontSize: 13.5, textTransform: 'capitalize',
              background: device === d ? SAGE : CARD, color: device === d ? ON_ACCENT : TITLE,
              border: `1px solid ${device === d ? SAGE : CARD_BORDER}`,
            }}>{d}</button>
        ))}
      </div>
      <div style={card}>
        {step === 'who' && (
          <>
            <h1 style={h1}>Who Are You?</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              Just enough for us to reply. No phone number needed, ever, and we
              only use this to answer this ticket.
            </p>
            <label style={label} htmlFor="tp-first-name">Your First Name</label>
            <input id="tp-first-name" style={input} placeholder="Benjamin" autoComplete="given-name" />
            <span style={label}>How Should We Reply?</span>
            <div style={{ display: 'grid', gap: 10 }}>
              {CONTACT_METHODS.map((m) => (
                <button key={m.name} type="button" aria-pressed={contact === m.name}
                  onClick={() => setContact(m.name)} style={choiceCard(contact === m.name)}>
                  <strong style={{ fontSize: 16 }}>{m.name}</strong>
                  {m.name === 'Email' && <> <Pill bg={ORANGE} fg={ON_ACCENT}>Preferred</Pill></>}
                  <div style={{ ...muted, fontSize: 14, marginTop: 2 }}>{m.plain}</div>
                </button>
              ))}
            </div>
            {contact === 'Email' && (
              <>
                <label style={label} htmlFor="tp-email">Email Address</label>
                <input id="tp-email" style={input} type="email" placeholder="you@domain.com" autoComplete="email" />
              </>
            )}
            {contact !== 'Email' && (
              <p style={{ ...muted, fontSize: 14 }}>
                No address to type. Your tracking link below is your ticket, and
                we answer in the {contact} thread you started.
              </p>
            )}
          </>
        )}

        {step === 'type' && (
          <>
            <h1 style={h1}>What Kind Of Request Is This?</h1>
            <p style={{ ...muted, marginTop: 0 }}>Pick the closest one. We sort out the rest.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {TICKET_TYPES.filter((t) => t.name !== 'Internal').map((t) => (
                <button key={t.name} type="button" aria-pressed={type === t.name}
                  onClick={() => setType(t.name)} style={choiceCard(type === t.name)}>
                  <strong style={{ fontSize: 16 }}>{t.name}</strong>
                  <div style={{ ...muted, fontSize: 13.5, marginTop: 2 }}>{t.plain}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'what' && (
          <>
            <h1 style={h1}>What Happened?</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              In your own words. What you expected, and what you got instead.
            </p>
            <span style={label}>Where Were You?</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Hunt', 'Bounty', 'Blog', 'Root', 'Somewhere Else'].map((s) => (
                <button key={s} type="button" aria-pressed={site === s} onClick={() => setSite(s)}
                  style={{
                    ...ghostBtn, padding: '9px 16px',
                    border: `2px solid ${site === s ? 'var(--jh-secondary)' : CARD_BORDER}`,
                    background: site === s ? CREAM : CARD,
                  }}>{s}</button>
              ))}
            </div>
            <label style={label} htmlFor="tp-what">Tell Us What Happened</label>
            <textarea id="tp-what" style={{ ...input, minHeight: 130, resize: 'vertical' }}
              defaultValue="The promise cards on the Bounty landing page have near-white text on white cards. I can barely read them." />
            <button type="button" style={{ ...ghostBtn, marginTop: 14 }}>
              Add A Screenshot (Helps, Never Required)
            </button>
          </>
        )}

        {step === 'tell-once' && (
          <>
            <h1 style={h1}>Tell Us Once. We Handle The Rest.</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              No repeating yourself. No chasing us for news. We track it, fix
              it, and tell you when it is done.
            </p>
            <div style={{ background: PALE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 16 }}>
              <p style={{ margin: '0 0 8px' }}><strong>{type}</strong> · {site} · Reply By {contact}</p>
              <p style={{ margin: 0 }}>
                The promise cards on the Bounty landing page have near-white text
                on white cards. I can barely read them.
              </p>
            </div>
            <ul style={{ lineHeight: 1.7, paddingLeft: 20, margin: '16px 0 0' }}>
              <li>First reply from a human within <strong>48 hours</strong>.</li>
              <li>One tracking link that shows every step, live.</li>
              <li>If it is not fixed, reopen it with one tap for 14 days.</li>
            </ul>
          </>
        )}

        {step === 'done' && (
          <>
            <h1 style={h1}>Ticket #17 Is In. Track It Live.</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              Thanks, Benjamin. This link is your ticket. Bookmark it, and watch
              it move. We reply within 48 hours.
            </p>
            <div style={{
              display: 'flex', gap: 8, alignItems: 'center', background: PALE,
              border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 12,
            }}>
              <code style={{ flex: 1, fontSize: 14, overflowWrap: 'anywhere' }}>
                support.jobhunter07.com/t/17
              </code>
              <button type="button" style={{ ...ghostBtn, padding: '8px 14px' }}>Copy Link</button>
            </div>
            <StatusTimeline current={0} />
          </>
        )}

        {step !== 'done' && (
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            {idx > 0 && <button type="button" onClick={back} style={ghostBtn}>Back</button>}
            <button type="button" onClick={next} style={{ ...primaryBtn, marginLeft: 'auto' }}>
              {step === 'tell-once' ? 'Send My Support Request' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </WizardShell>
  );
}

function StatusTimeline({ current }: { current: number }) {
  const stages = ['Received', 'Triaged', 'Working On It', 'Resolved'];
  return (
    <ol style={{ listStyle: 'none', padding: 0, margin: '20px 0 0' }}>
      {stages.map((s, i) => (
        <li key={s} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '7px 0' }}>
          <span aria-hidden="true" style={{
            width: 26, height: 26, borderRadius: 99, flex: 'none', fontSize: 13, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: i < current ? SAGE : i === current ? ORANGE : SAGE_TINT,
            color: i <= current ? ON_ACCENT : DEEP,
          }}>{i < current ? <Icon name="check" size={15} /> : i + 1}</span>
          <span style={{ fontWeight: i === current ? 800 : 500, color: i > current ? META : TITLE }}>
            {s}{i === current ? ' · You Are Here' : ''}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Reporter tracking page ---------------- */

export function TrackingPage({ state = 'working', theme, preset, palette, mode, radius, density, font, ...colorProps }: { state?: 'working' | 'resolved'; theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const resolved = state === 'resolved';
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM" />
        <div style={card}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
            <Pill bg={SAGE_TINT} fg={DEEP}>Bug</Pill>
            <Pill bg={resolved ? GREEN_BG : AMBER_BG} fg={resolved ? DEEP : AMBER}>
              {resolved ? 'Resolved · Waiting For Your Word' : 'Working On It'}
            </Pill>
          </div>
          <h1 style={{ ...h1, marginTop: 14 }}>
            Bounty Landing Promise Cards: Near-White Text On White Cards
          </h1>
          <p style={{ ...muted, marginTop: 0 }}>
            Hi Benjamin. You told us once, on LinkedIn. Here is everything that
            has happened since, and what happens next.
          </p>
          <StatusTimeline current={resolved ? 3 : 2} />

          <h2 style={{ ...h2, marginTop: 26 }}>Replies From A Human</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ background: PALE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 14 }}>
              <p style={{ margin: '0 0 4px' }}>
                <strong>Tom</strong> <span style={muted}>· Dec 22, 9:44 PM ET · First Reply, 4h 12m After You Wrote</span>
              </p>
              <p style={{ margin: 0 }}>
                You are right, Benjamin, thank you. The promise cards are
                near-white text on white. We reproduced it, it is Ticket #1 in
                our pipeline, and the contrast fix is queued as a quick win.
                We will tell you here the moment it is live.
              </p>
            </div>
            {resolved && (
              <div style={{ background: GREEN_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 14 }}>
                <p style={{ margin: '0 0 4px' }}>
                  <strong>Brian</strong> <span style={muted}>· Dec 24, 11:02 AM ET</span>
                </p>
                <p style={{ margin: 0 }}>
                  Fixed and live. The promise cards now use dark text on white,
                  checked on desktop and iPad. Take a look and tell us if it
                  reads clean for you now.
                </p>
              </div>
            )}
          </div>

          <h2 style={{ ...h2, marginTop: 26 }}>Your Clock, In The Open</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5 }}>
            <tbody>
              {[
                ['Received', 'Dec 22, 2026 · 5:32 PM ET · LinkedIn DM'],
                ['First Reply', 'Dec 22, 2026 · 9:44 PM ET · 4h 12m, Inside Our 48-Hour Promise'],
                ['Resolved', resolved ? 'Dec 24, 2026 · 11:02 AM ET · 1d 17h 30m Total' : 'Not Yet · We Update This Page As It Moves'],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderTop: `1px solid ${CARD_BORDER}` }}>
                  <td style={{ padding: '9px 8px 9px 0', fontWeight: 700, whiteSpace: 'nowrap' }}>{k}</td>
                  <td style={{ padding: '9px 0' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {resolved ? (
            <div style={{ marginTop: 22, background: CREAM, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 16 }}>
              <h2 style={h2}>Is It Fixed For You?</h2>
              <p style={{ marginTop: 0 }}>
                This ticket stays open for your word for 14 days. Day 3 of 14.
                If we hear nothing, it closes on its own, and your reopen link
                still works any time after that.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" style={primaryBtn}>It Is Fixed, Close It</button>
                <button type="button" style={ghostBtn}>Still Broken, Reopen</button>
              </div>
            </div>
          ) : (
            <p style={{ ...muted, marginTop: 20, fontSize: 14.5 }}>
              Something to add? Reply in the same LinkedIn thread, or right
              here. You never have to explain it twice.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Brian admin dashboard ---------------- */


const SEGMENT_COLORS = [SAGE, 'var(--sp-seg2)', ORANGE, 'var(--sp-seg4)', 'var(--sp-seg5)', DEEP];
function SegmentedScore({ ticket }: { ticket: SampleTicket }) {
  return (
    <div>
      <div role="img" aria-label={`Score ${ticket.score} of 100: ${ticket.parts.map((x) => `${x.name} ${x.got} of ${x.max}`).join(', ')}`}
        style={{ display: 'flex', gap: 3 }}>
        {ticket.parts.map((part, i) => (
          <span key={part.name} title={`${part.name}: ${part.got}/${part.max}`}
            style={{ flex: part.max, height: 10, borderRadius: 99, background: PAGE_BG, border: `1px solid ${CARD_BORDER}`, overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '100%', width: `${(part.got / part.max) * 100}%`, background: SEGMENT_COLORS[i] }} />
          </span>
        ))}
      </div>
      <p style={{ ...muted, fontSize: 11, margin: '5px 0 0' }}>
        People 40 · Velocity 15 · Age 15 · Journey 15 · Quick Win 10 · Confidence 5
      </p>
    </div>
  );
}

function sourceIcon(source: string): keyof typeof ICON_PATHS {
  if (source.includes('LinkedIn')) return 'work';
  if (source === 'X') return 'label';
  if (source.includes('Feedback')) return 'chat_bubble';
  if (source.includes('Slack')) return 'chat_bubble';
  if (source.includes('Clarity')) return 'visibility';
  if (source.includes('Email')) return 'mail';
  return 'web';
}

const TYPE_TONES: Record<string, string> = {
  Bug: 'var(--sp-typeBug)', Privacy: 'var(--sp-typePrivacy)',
  Account: 'var(--sp-typeAccount)', Billing: 'var(--sp-typeBilling)',
  Matching: 'var(--sp-typeMatching)', 'Feature Request': 'var(--sp-typeFeature)',
  Question: 'var(--sp-typeQuestion)', Internal: 'var(--sp-typeInternal)',
};
function TicketCard({ ticket }: { ticket: SampleTicket }) {
  return (
    <article style={{ ...card, padding: 14, borderRadius: 12 }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        <Pill bg={DEEP} fg={CREAM}>#{ticket.id}</Pill>
        <SeverityPill sev={ticket.sev} />
        <Pill bg={TYPE_TONES[ticket.type] ?? SAGE_TINT} fg={ON_ACCENT}>{ticket.type}</Pill>
        <span style={{ marginLeft: 'auto', fontWeight: 800, fontSize: 18 }}>
          {ticket.score}<span style={{ ...muted, fontSize: 12, fontWeight: 600 }}>/100</span>
        </span>
      </div>
      <h3 style={{ fontFamily: serif, fontSize: 17, margin: '9px 0 6px', lineHeight: 1.35, color: TITLE }}>{ticket.title}</h3>
      <p style={{ ...muted, fontSize: 13, margin: '0 0 8px' }}>
        <Icon name={sourceIcon(ticket.source)} size={16} /> {ticket.source} · {ticket.people} {ticket.people === 1 ? 'Person' : 'People'} Affected
      </p>
      <SegmentedScore ticket={ticket} />
      <p style={{ fontSize: 13, fontWeight: 700, color: clockColor(ticket.clockState), margin: '9px 0 0' }}>
        48-Hour Clock: {ticket.clock}
      </p>
      {ticket.note && <p style={{ ...muted, fontSize: 12.5, margin: '4px 0 0' }}>{ticket.note}</p>}
      <div style={{ display: 'flex', marginTop: 10 }}>
        <button type="button" aria-label={`Move ticket ${ticket.id} to previous lane`}
          style={{ ...ghostBtn, padding: '4px 10px', borderRadius: 999, fontSize: 12.5 }}>
          <Icon name="chevron_left" size={16} /> Lane
        </button>
        <button type="button" aria-label={`Move ticket ${ticket.id} to next lane`}
          style={{ ...ghostBtn, padding: '4px 10px', borderRadius: 999, fontSize: 12.5, marginLeft: 'auto' }}>
          Lane <Icon name="chevron_right" size={16} />
        </button>
      </div>
    </article>
  );
}

const LANE_ICONS: Record<string, keyof typeof ICON_PATHS> = {
  Now: 'bolt', Next: 'arrow_forward', Later: 'schedule', Watch: 'visibility',
  'Admin Help': 'person', 'Waiting On User': 'chat_bubble',
};
/* Lane accents (neutral-first variant): Now sage, Next slate, Later stone,
 * Watch plum, Admin Help orange, Waiting On User ochre. */
const LANE_ACCENTS: Record<string, string> = {
  Now: 'var(--sp-laneNow)', Next: 'var(--sp-laneNext)', Later: 'var(--sp-laneLater)',
  Watch: 'var(--sp-laneWatch)', 'Admin Help': 'var(--sp-laneAdminHelp)',
  'Waiting On User': 'var(--sp-laneWaitingOnUser)',
};
function Lane({ name, rule, tickets }: { name: string; rule: string; tickets: SampleTicket[] }) {
  return (
    <section aria-label={`${name} lane`} style={{ minWidth: 260, flex: '1 1 260px', background: CARD, border: `1px solid ${CARD_BORDER}`, borderRadius: 18, padding: 12 }}>
      <div style={{ background: PALE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: '10px 14px', marginBottom: 12 }}>
        <h2 style={{ ...h2, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: LANE_ACCENTS[name] }}><Icon name={LANE_ICONS[name]} /></span>
          {name} <span style={{ ...muted, fontSize: 14, fontWeight: 600 }}>· {tickets.length}</span>
        </h2>
        <p style={{ ...muted, fontSize: 12.5, margin: '3px 0 0' }}>{rule}</p>
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        {tickets.map((t) => <TicketCard key={t.id} ticket={t} />)}
      </div>
    </section>
  );
}

export function AdminDashboard({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const strip: [string, string, string, string][] = [
    ['Open Tickets', '14', 'Across 6 Lanes', 'Target: Under 20'],
    ['P0 / P1', '4', '1 P0 Money Gate', 'Target: Zero P0 Waiting'],
    ['48-Hour At Risk', '3', '1 Breached · 2 At Risk', '24/7 Continuous Clock'],
    ['Median First Reply', '6h 20m', 'Promise: 48 Hours', 'Target: Under 24h'],
    ['Median Resolution', '2.1 Days', 'P1 Median: 1.2 Days', 'Target: Under 3 Days'],
  ];
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <TopNav active="All Tickets" />
        <DeskHeader title="Ticket Pipeline" />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {['All Tickets (14)', 'Seekers (6)', 'Talent Hunters (4)', 'Recruiter Partners (2)', 'Internal / Untagged (2)'].map((r, i) => (
            <button key={r} type="button" aria-pressed={i === 0} style={{
              ...ghostBtn, padding: '8px 16px', borderRadius: 999,
              background: i === 0 ? SAGE : CARD, color: i === 0 ? ON_ACCENT : TITLE,
              border: `1px solid ${i === 0 ? SAGE : CARD_BORDER}`,
            }}>{r}</button>
          ))}
          <span style={{ ...muted, fontSize: 13 }}>Showing 14 of 14 open tickets. Resolved — pending confirmation sits in Admin Help review.</span>
          <button type="button" onClick={() => setSettingsOpen(true)} style={{ ...ghostBtn, marginLeft: 'auto' }}>
            <Icon name="settings" size={18} /> Settings
          </button>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 12, margin: '18px 0 26px',
        }}>
          {strip.map(([name, value, sub, target]) => (
            <div key={name} style={{
              ...card, padding: 16,
              borderTop: `4px solid ${name.includes('At Risk') ? ORANGE : SAGE}`,
              background: name.includes('At Risk') ? 'var(--sp-riskBg)' : CARD,
            }}>
              <div style={{ ...muted, fontSize: 12.5, fontWeight: 700, letterSpacing: 0.4 }}>{name.toUpperCase()}</div>
              <div style={{ fontSize: 30, fontWeight: 800, margin: '2px 0', color: name.includes('At Risk') ? ORANGE : TITLE }}>{value}</div>
              <div style={{ ...muted, fontSize: 13, marginBottom: 8 }}>{sub}</div>
              <Pill bg={PALE} fg={DEEP}>{target}</Pill>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Lane name="Now" rule="Gates + 80 And Up · Max 5 Active, Pull Only" tickets={NOW} />
          <Lane name="Next" rule="Score 65-79 · Ready When A Now Slot Frees" tickets={NEXT} />
          <Lane name="Later" rule="Score 40-64 · Reviewed Weekly" tickets={LATER} />
          <Lane name="Watch" rule="Under 40 + Feature Requests Gathering Votes" tickets={WATCH} />
          <Lane name="Admin Help" rule="Money, Legal, Pricing, Deletions, Pins" tickets={ADMIN_HELP} />
          <Lane name="Waiting On User" rule="Waiting On Info · Clock Pauses After A Clear Ask" tickets={WAITING_ON_USER} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginTop: 28 }}>
          <section style={card} aria-label="Source mix">
            <h2 style={h2}>Where Tickets Come From</h2>
            {([
              ['Public Form', 38, SAGE], ['Clarity / Tom Internal', 21, 'var(--sp-plum)'],
              ['LinkedIn DM', 17, 'var(--sp-slate)'], ['Feedback Votes', 12, 'var(--sp-ochre)'],
              ['Slack', 8, 'var(--sp-stone)'], ['X', 4, ORANGE],
            ] as const).map(([name, pct, tone]) => (
              <div key={name as string} style={{
                display: 'grid', gridTemplateColumns: '170px 1fr 44px', gap: 8,
                alignItems: 'center', fontSize: 13.5, margin: '5px 0',
              }}>
                <span style={muted}>{name}</span>
                <span style={{ height: 10, borderRadius: 99, background: PALE, border: `1px solid ${CARD_BORDER}`, overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: `${pct}%`, background: tone }} />
                </span>
                <span style={{ fontWeight: 700, textAlign: 'right' }}>{pct}%</span>
              </div>
            ))}
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Every source lands in the same pipeline, with its channel and
              timing on the ticket.
            </p>
          </section>

          <section style={card} aria-label="Timing stats">
            <h2 style={h2}>Timing, Honest Numbers</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ textAlign: 'left' }}>
                  <th style={{ padding: '6px 8px 6px 0' }}>Severity</th>
                  <th style={{ padding: '6px 8px' }}>Open</th>
                  <th style={{ padding: '6px 8px' }}>First Reply Median / P90</th>
                  <th style={{ padding: '6px 0' }}>Resolution Median / P90</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['P0', '1', '22m / 1h 10m', '9h / 1.4 Days'],
                  ['P1', '3', '3h 05m / 19h', '1.2 Days / 3.8 Days'],
                  ['P2', '6', '7h 40m / 31h', '2.6 Days / 6.1 Days'],
                  ['P3', '4', '12h / 44h', '4.0 Days / 9.5 Days'],
                ].map(([sev, open, reply, res]) => (
                  <tr key={sev} style={{ borderTop: `1px solid ${CARD_BORDER}` }}>
                    <td style={{ padding: '7px 8px 7px 0', fontWeight: 800 }}>{sev}</td>
                    <td style={{ padding: '7px 8px' }}>{open}</td>
                    <td style={{ padding: '7px 8px' }}>{reply}</td>
                    <td style={{ padding: '7px 0' }}>{res}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Reply clock runs 24/7 continuous, no weekend pause. Aging: 9 under 48 hours, 3 at 2-7 days, 2 over 7 days.
              Reopen rate 6%. Oldest Now ticket: 1d 4h.
            </p>
          </section>
        </div>
        <SupportFooter />
        {settingsOpen && (
          <div style={{
            position: 'fixed', inset: 0, background: 'rgba(24, 38, 30, 0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, zIndex: 20,
          }}>
            <div role="dialog" aria-label="Support settings" style={{ ...card, maxWidth: 560, width: '100%', padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <h2 style={{ ...h2, margin: 0 }}>Support Settings</h2>
                <button type="button" aria-label="Close settings" onClick={() => setSettingsOpen(false)}
                  style={{ ...ghostBtn, marginLeft: 'auto', borderRadius: 999, width: 38, height: 38, padding: 0 }}>
                  <Icon name="close" />
                </button>
              </div>
              <p style={{ ...muted }}>
                Every rule is configurable at its approved baseline default:
                weights, bands, WIP, escalation 5/10/25, autonomy, routing,
                notifications, 14-day reopen. Reply clock baseline is
                24/7 continuous, no weekend pause.
              </p>
              <ul style={{ lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Weights: People 40 · Velocity 15 · Age 15 · Journey 15 · Quick Win 10 · Confidence 5</li>
                <li>Bands: Now 80+ · Next 65-79 · Later 40-64 · Watch under 40</li>
                <li>Settings Version 7 · versioned and audited</li>
              </ul>
              <button type="button" style={primaryBtn}>Open Full Settings</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Ticket detail (Brian admin) ---------------- */

export function TicketDetail({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const t = TICKET_ONE;
  const rows: [string, string][] = [
    ['Source Channel', 'LinkedIn DM'],
    ['Reporter', 'Benjamin (First Name Only On File)'],
    ['Contact Path', 'LinkedIn Thread · No Email On File'],
    ['Site / Surface', 'Bounty Landing Page, Promise Cards'],
    ['Received', 'Dec 22, 2026 · 5:32 PM ET'],
    ['Triaged', 'Dec 22, 2026 · 9:31 PM ET · 3h 59m After Receipt'],
    ['First Reply', 'Dec 22, 2026 · 9:44 PM ET · 4h 12m, Inside The 48-Hour Clock'],
    ['Reporter Notified', 'Dec 22, 2026 · 9:44 PM ET · Same LinkedIn Thread'],
    ['Resolved', 'Not Yet'],
    ['Reopened', 'Never · Reopen Window 14 Days After Resolution'],
  ];
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM · BRIAN ONLY" />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
          <SeverityPill sev={t.sev} />
          <Pill bg={SAGE_TINT} fg={DEEP}>Bug</Pill>
          <Pill bg={AMBER_BG} fg={AMBER}>Watch Lane · Quick-Win Slot</Pill>
          <button type="button" style={{ ...ghostBtn, marginLeft: 'auto', padding: '9px 16px' }}>
            Pin To Now
          </button>
        </div>
        <h1 style={{ ...h1, marginTop: 14 }}>{t.title}</h1>
        <p style={{ ...muted, marginTop: 0, maxWidth: 760 }}>
          First real ticket in the pipeline. Benjamin reported near-white text
          on the white promise cards by LinkedIn DM. Reproduced from his
          description; contrast fix estimated under one hour.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: 16, marginTop: 20 }}>
          <section style={card} aria-label="Source and timing">
            <h2 style={h2}>Source And Timing</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k} style={{ borderTop: `1px solid ${CARD_BORDER}` }}>
                    <td style={{ padding: '8px 10px 8px 0', fontWeight: 700, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{k}</td>
                    <td style={{ padding: '8px 0' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Every stage is timestamped in ET. Unknown stays blank, never guessed.
            </p>
          </section>

          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <section style={card} aria-label="Triage score breakdown">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <h2 style={{ ...h2, marginBottom: 0 }}>Triage Score</h2>
                <span style={{ fontSize: 30, fontWeight: 800 }}>{t.score}<span style={{ ...muted, fontSize: 14 }}>/100</span></span>
                <Pill bg={SAGE_TINT} fg={DEEP}>Band: Watch, Under 40</Pill>
              </div>
              <p style={{ ...muted, fontSize: 13.5 }}>
                No hard gate hit. One person affected keeps the score low, and
                that is honest. It still moves now through the quick-win slot:
                under an hour, low regression risk, first-impression surface.
              </p>
              <ScoreBars ticket={t} />
              <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
                Bands: 80+ Now · 65-79 Next · 40-64 Later · Under 40 Watch.
                A score that cannot be explained does not move work.
              </p>
            </section>

            <section style={card} aria-label="Bot tags and claim">
              <h2 style={h2}>Who Is Working It</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <Pill bg={DEEP} fg={CREAM}>bot:tom · Claimed</Pill>
                <Pill bg={SAGE_TINT} fg={DEEP}>bot:qa · Verify After Fix</Pill>
                <Pill bg={SAGE_TINT} fg={DEEP}>Repo: bounty</Pill>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                <tbody>
                  {[
                    ['Claim', 'bot:tom · Dec 22, 9:47 PM ET'],
                    ['Lease Expires', 'In 42 Minutes · Renewed By Progress, Not By Silence'],
                    ['If Lease Expires', 'Ticket Returns To Its Lane, Nobody Else Touches It Meanwhile'],
                    ['GitHub', 'Issue Linked In JobHunter07/bounty · Stays Open For Brian Review'],
                    ['Close Rule', 'No Bot Closes Its Own Ticket · Verification + Benjamin Confirm'],
                  ].map(([k, v]) => (
                    <tr key={k} style={{ borderTop: `1px solid ${CARD_BORDER}` }}>
                      <td style={{ padding: '8px 10px 8px 0', fontWeight: 700, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{k}</td>
                      <td style={{ padding: '8px 0' }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Settings: every rule configurable ---------------- */

function SettingRow({ name, plain, children }: { name: string; plain: string; children: ReactNode }) {
  return (
    <div style={{
      display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap',
      padding: '11px 0', borderTop: `1px solid ${CARD_BORDER}`,
    }}>
      <div style={{ flex: '1 1 300px' }}>
        <div style={{ fontWeight: 700 }}>{name}</div>
        <div style={{ ...muted, fontSize: 13 }}>{plain}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>
    </div>
  );
}

function Num({ value, unit, ariaLabel }: { value: number; unit?: string; ariaLabel: string }) {
  return (
    <label style={{ display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 14 }}>
      <input type="number" defaultValue={value} aria-label={ariaLabel}
        style={{ ...input, width: 78, padding: '8px 10px', fontSize: 15 }} />
      {unit && <span style={muted}>{unit}</span>}
    </label>
  );
}

function Toggle({ on, ariaLabel }: { on: boolean; ariaLabel: string }) {
  const [state, setState] = useState(on);
  return (
    <button type="button" role="switch" aria-checked={state} aria-label={ariaLabel}
      onClick={() => setState(!state)}
      style={{
        width: 56, height: 30, borderRadius: 99, border: 'none', cursor: 'pointer',
        background: state ? SAGE : CARD_BORDER, position: 'relative', flex: 'none',
      }}>
      <span style={{
        position: 'absolute', top: 3, left: state ? 29 : 3, width: 24, height: 24,
        borderRadius: 99, background: ON_ACCENT, transition: 'left 120ms ease',
      }} />
    </button>
  );
}

function Select({ value, options, ariaLabel }: { value: string; options: string[]; ariaLabel: string }) {
  return (
    <select defaultValue={value} aria-label={ariaLabel}
      style={{ ...input, width: 'auto', padding: '8px 10px', fontSize: 14.5 }}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function SettingsSection({ title, plain, children }: { title: string; plain: string; children: ReactNode }) {
  return (
    <section style={{ ...card, marginTop: 16 }} aria-label={title}>
      <h2 style={{ ...h2, marginBottom: 2 }}>{title}</h2>
      <p style={{ ...muted, margin: '0 0 6px', fontSize: 14 }}>{plain}</p>
      {children}
    </section>
  );
}

export function TicketSettings({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM · BRIAN ONLY" />
        <h1 style={h1}>Support Settings</h1>
        <p style={{ ...muted, marginTop: 0, maxWidth: 720 }}>
          Every rule is a setting. The values below are the approved baseline
          defaults; Brian can change any of them here, and nothing is buried
          in code.
        </p>
        <div style={{
          background: CREAM, border: `1px solid ${CARD_BORDER}`, borderRadius: 12,
          padding: '12px 16px', fontSize: 14,
        }}>
          <strong>Settings Version 7</strong> · Last changed by Brian, Dec 22, 2026.
          Every change is versioned and audited, and each ticket keeps the
          rules it was triaged under. <a href="#history" style={{ color: ORANGE, fontWeight: 700 }}>View Change History</a>
        </div>

        <SettingsSection title="Triage Score Weights"
          plain="Inside a severity, tickets rank by this score. People affected carries the most weight. Weights must add to 100.">
          <SettingRow name="People Affected" plain="Unique people in the cluster. Feedback votes add up to +6 inside this cap.">
            <Num value={40} unit="of 100" ariaLabel="People affected weight" />
          </SettingRow>
          <SettingRow name="Velocity" plain="New unique reporters in 24 hours against the cluster baseline.">
            <Num value={15} unit="of 100" ariaLabel="Velocity weight" />
          </SettingRow>
          <SettingRow name="Age / Clock" plain="Oldest waiting ticket in the cluster. A 48-hour breach earns the full weight.">
            <Num value={15} unit="of 100" ariaLabel="Age and clock weight" />
          </SettingRow>
          <SettingRow name="Journey Value" plain="Blocks a core journey or conversion scores highest. Seekers are never discounted for being free.">
            <Num value={15} unit="of 100" ariaLabel="Journey value weight" />
          </SettingRow>
          <SettingRow name="Quick Win" plain="Fix under one hour with low regression risk scores highest.">
            <Num value={10} unit="of 100" ariaLabel="Quick win weight" />
          </SettingRow>
          <SettingRow name="Confidence" plain="Reproduced with evidence scores highest. Low confidence routes to Waiting On User, not a bot.">
            <Num value={5} unit="of 100" ariaLabel="Confidence weight" />
          </SettingRow>
          <p style={{ fontWeight: 700, margin: '12px 0 0' }}>
            Total: 100 of 100 <Pill bg={GREEN_BG} fg={DEEP}>Balanced</Pill>
          </p>
        </SettingsSection>

        <SettingsSection title="Score Bands And Lanes"
          plain="Where a score lands. P0 and P1 hard gates override bands, always.">
          <SettingRow name="Now Band Starts At" plain="Gates plus this score and up. Bots pull from here.">
            <Num value={80} ariaLabel="Now band minimum score" />
          </SettingRow>
          <SettingRow name="Next Band Starts At" plain="Ready the moment a Now slot frees.">
            <Num value={65} ariaLabel="Next band minimum score" />
          </SettingRow>
          <SettingRow name="Later Band Starts At" plain="Reviewed weekly. Under this is Watch.">
            <Num value={40} ariaLabel="Later band minimum score" />
          </SettingRow>
          <SettingRow name="Expedite Limit" plain="Active P0 expedites at once. A second one needs Brian's explicit call.">
            <Num value={1} unit="active" ariaLabel="Expedite work in progress limit" />
          </SettingRow>
          <SettingRow name="Now Lane Limit" plain="Active clusters. Starting everything finishes nothing.">
            <Num value={5} unit="active" ariaLabel="Now lane work in progress limit" />
          </SettingRow>
          <SettingRow name="Next Lane Limit" plain="Ready clusters waiting for a Now slot.">
            <Num value={10} unit="ready" ariaLabel="Next lane limit" />
          </SettingRow>
          <SettingRow name="Pull Slot Mix" plain="Standard highest-ordered, quick wins, oldest anti-starvation, intangible prevention.">
            <Num value={60} unit="%" ariaLabel="Standard pull percentage" />
            <Num value={20} unit="%" ariaLabel="Quick win pull percentage" />
            <Num value={10} unit="%" ariaLabel="Oldest pull percentage" />
            <Num value={10} unit="%" ariaLabel="Intangible pull percentage" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Escalation"
          plain="When a cluster grows, it moves up a band and Brian hears about it.">
          <SettingRow name="People Thresholds" plain="Unique people crossing each line escalates one band.">
            <Num value={5} ariaLabel="First escalation threshold" />
            <Num value={10} ariaLabel="Second escalation threshold" />
            <Num value={25} ariaLabel="Third escalation threshold" />
            <span style={muted}>unique people</span>
          </SettingRow>
          <SettingRow name="Velocity Spike" plain="New reporters in a day, or a multiple of the cluster baseline.">
            <Num value={5} unit="per day" ariaLabel="Velocity spike reporters per day" />
            <Num value={3} unit="x baseline" ariaLabel="Velocity spike multiple" />
          </SettingRow>
          <SettingRow name="Reopen Or Regression" plain="A fix that did not hold escalates one band and needs a regression test.">
            <Toggle on ariaLabel="Escalate on reopen or regression" />
          </SettingRow>
          <SettingRow name="Bot Lease Expired Twice" plain="Back to its lane, tagged needs approval, Brian told in the digest. Never a retry loop.">
            <Toggle on ariaLabel="Escalate after two expired bot leases" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Clocks And Reopen"
          plain="The promises reporters can see on their tracking page.">
          <SettingRow name="First Reply Promise" plain="A human first reply on every ticket, shown on the dashboard aging buckets.">
            <Num value={48} unit="hours" ariaLabel="First reply promise in hours" />
          </SettingRow>
          <SettingRow name="Reply Clock Runs" plain="Brian decided Dec 22, 2026: 24/7 continuous, no weekend pause. Configurable here if that ever changes.">
            <Select value="24/7 Continuous" options={['24/7 Continuous', 'Business Days Only']} ariaLabel="Reply clock schedule" />
          </SettingRow>
          <SettingRow name="Reopen Window" plain="Resolved tickets wait for the reporter's word this long, then auto-close. The reopen link works any time after.">
            <Num value={14} unit="days" ariaLabel="Reopen window in days" />
          </SettingRow>
          <SettingRow name="Gentle Nudge" plain="One nudge inside the reopen window, through the reporter's own contact path.">
            <Num value={7} unit="days in" ariaLabel="Reopen nudge day" />
          </SettingRow>
          <SettingRow name="Waiting On User Nudges" plain="After a clear ask, the clock pauses. This many nudges, then park with a reopen link.">
            <Num value={2} unit="nudges" ariaLabel="Needs user nudge count" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Bot Autonomy"
          plain="What each bot may do alone, and what waits for Brian. No bot closes its own ticket.">
          <SettingRow name="bot:qa" plain="Reproduce, add evidence, verify fixes. Never ships code.">
            <Select value="Verify Only" options={['Verify Only', 'Off']} ariaLabel="bot qa autonomy" />
          </SettingRow>
          <SettingRow name="bot:openhands" plain="Scoped fixes in one repo under proper process, PR plus tests.">
            <Select value="Fix With Verify Gate" options={['Fix With Verify Gate', 'Draft Only', 'Off']} ariaLabel="bot openhands autonomy" />
          </SettingRow>
          <SettingRow name="bot:tom" plain="Triage, cluster, draft replies, scoped fixes, confirm live.">
            <Select value="Triage And Fix" options={['Triage And Fix', 'Triage Only', 'Off']} ariaLabel="bot tom autonomy" />
          </SettingRow>
          <SettingRow name="human:brian" plain="Money, legal, pricing, deletions, public copy, pins. Always Brian.">
            <Pill bg={DEEP} fg={CREAM}>Always Brian</Pill>
          </SettingRow>
          <SettingRow name="Claim Lease Length" plain="One bot works a ticket at a time. An expired lease returns it to its lane.">
            <Num value={60} unit="minutes" ariaLabel="Claim lease length in minutes" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Routing By Type"
          plain="Where each ticket type goes first: lane, repo, and who picks it up.">
          {[
            ['Bug', 'Owning Repo By Surface', 'bot:tom'],
            ['Account', 'Ticket-Only First', 'bot:tom'],
            ['Billing', 'Admin Help, Ticket-Only', 'human:brian'],
            ['Matching', 'Hunt + Plans, Brian Approves Gate Changes', 'bot:tom'],
            ['Feature Request', 'Feedback + Watch', 'human:brian'],
            ['Question', 'Answered At Triage', 'bot:tom'],
            ['Internal', 'Same Pipeline, Excluded From Public Counts', 'bot:tom'],
            ['Privacy', 'Admin Help, Ticket-Only, Clock Tracked', 'human:brian'],
          ].map(([type, route, who]) => (
            <SettingRow key={type} name={type} plain={route}>
              <Select value={who} options={['bot:tom', 'bot:openhands', 'bot:qa', 'human:brian']}
                ariaLabel={`Routing owner for ${type}`} />
            </SettingRow>
          ))}
        </SettingsSection>

        <SettingsSection title="Notifications"
          plain="Who hears what, and when. Reporters are answered on their own contact path.">
          <SettingRow name="Reporter Updates" plain="Received, first reply, status changes, resolved, reopen nudge.">
            <Toggle on ariaLabel="Reporter update notifications" />
          </SettingRow>
          <SettingRow name="Brian Instant Alerts" plain="P0 and P1, 48-hour breach risk, and 5/10/25 threshold crossings.">
            <Toggle on ariaLabel="Brian instant alerts" />
          </SettingRow>
          <SettingRow name="Brian Daily Digest" plain="Now lane, breaches, threshold crossings, one message a day.">
            <Toggle on ariaLabel="Brian daily digest" />
            <Select value="8:00 AM ET" options={['7:00 AM ET', '8:00 AM ET', '9:00 AM ET']} ariaLabel="Daily digest time" />
          </SettingRow>
          <SettingRow name="Weekly Lane Review" plain="Later and Watch review, Won't Do proposals with plain reasons.">
            <Toggle on ariaLabel="Weekly lane review reminder" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Theme & Brand Surfaces"
          plain="Admin pick = public/guest default. Every user overrides it in their own Settings → Theme; their per-user preference (preset or custom) wins for them.">
          <ThemeMaker initialPreset="balanced-stone" />
          <SettingRow name="Dark Mode" plain="Dark token set for the chosen preset. Visitors toggle light/dark for themselves.">
            <Toggle on={false} ariaLabel="Dark mode" />
          </SettingRow>
          <SettingRow name="Density" plain="Comfortable spacing, or compact for dense admin work.">
            <Select value="Comfortable" options={['Comfortable', 'Compact']} ariaLabel="Theme density" />
          </SettingRow>
          <SettingRow name="Font Pairing" plain="DM Serif Display headings with DM Sans body is the baseline.">
            <Select value="Serif Headings + Sans Body" options={['Serif Headings + Sans Body', 'All Sans', 'All Serif']} ariaLabel="Font pairing" />
          </SettingRow>
        </SettingsSection>

        <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
          <button type="button" style={primaryBtn}>Save As Version 8</button>
          <button type="button" style={ghostBtn}>Restore Baseline Defaults</button>
          <p style={{ ...muted, fontSize: 13.5, margin: 'auto 0 auto auto' }}>
            Saving never rewrites history. Open tickets re-score under the new
            version, and the audit log says who changed what.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Reference chrome: top nav, desk header, footer ---------------- */

const NAV_ITEMS = ['All Tickets', 'Seekers', 'Talent Hunters', 'Recruiter Partners', 'Knowledge Base'];

export function TopNav({ active }: { active: string }) {
  return (
    <header style={{
      display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap',
      paddingBottom: 14, marginBottom: 22, borderBottom: `2px solid ${ORANGE}`,
    }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <CompassMark />
        <div>
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 22, lineHeight: 1.1 }}>JobHunter07</div>
          <div style={{ color: ORANGE, fontSize: 11.5, fontWeight: 800, letterSpacing: 1.2 }}>
            SUPPORT.JOBHUNTER07.COM
          </div>
        </div>
      </div>
      <nav aria-label="Support" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginLeft: 'auto' }}>
        {NAV_ITEMS.map((item) => (
          <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
            aria-current={item === active ? 'page' : undefined}
            style={{
              padding: '8px 12px', textDecoration: 'none', fontSize: 15,
              fontWeight: item === active ? 800 : 500,
              color: item === active ? TITLE : META,
              borderBottom: item === active ? `3px solid ${ORANGE}` : '3px solid transparent',
            }}>{item}</a>
        ))}
      </nav>
      <button type="button" style={{ ...primaryBtn, borderRadius: 999, padding: '12px 22px' }}>
        <Icon name="add" /> New Support Request
      </button>
    </header>
  );
}

export function DeskHeader({ title }: { title: string }) {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 18 }}>
      <div>
        <p style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.4, fontSize: 12.5, margin: '0 0 4px' }}>
          SUPPORT &amp; TRIAGE DESK
        </p>
        <h1 style={{ ...h1, margin: 0 }}>{title}</h1>
      </div>
      <p style={{ ...muted, margin: '6px 0 0 auto', maxWidth: 420, fontSize: 15 }}>
        Either side hunts, neither is prey, the target is always the role.
        Seekers are free forever.
      </p>
    </div>
  );
}

export function SupportFooter() {
  return (
    <footer style={{
      display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center',
      borderTop: `1px solid ${CARD_BORDER}`, marginTop: 30, paddingTop: 16,
      fontSize: 13.5, color: META,
    }}>
      <span>
        <Icon name="explore" size={18} /> JobHunter07 Support Desk · Either side hunts, neither is prey, the
        target is always the role.
      </span>
      <span style={{ marginLeft: 'auto' }}>
        Field Guides &nbsp;·&nbsp; Seekers Free Forever &nbsp;·&nbsp; 48-Hour Reply Clock
      </span>
    </footer>
  );
}

/* ---------------- Queue desk (reference layout, spec data) ---------------- */

interface QueueTicket {
  ref: string; role: string; title: string; status: 'Open' | 'Waiting' | 'Resolved';
  priority: string; topic: string; age: string;
}
const QUEUE: QueueTicket[] = [
  { ref: '#JH-1042', role: 'Seeker', title: 'Pay Floor Filter Resetting On Saved Role Alerts', status: 'Open', priority: 'High Priority', topic: 'Role Alerts', age: '12m ago' },
  { ref: '#JH-1041', role: 'Talent Hunter', title: 'Verifying 48-Hour Reply Clock On Direct Role Posts', status: 'Open', priority: 'Normal Priority', topic: 'Reply Clock', age: '1h ago' },
  { ref: '#JH-1039', role: 'Recruiter Partner', title: 'Connecting Agency Seat To Talent Hunter Workspace', status: 'Waiting', priority: 'Normal Priority', topic: 'Partner Access', age: '3h ago' },
  { ref: '#JH-1036', role: 'Seeker', title: 'Confirming Free-Forever Seeker Account Export Format', status: 'Resolved', priority: 'Low Priority', topic: 'Data Portability', age: 'Yesterday' },
  { ref: '#JH-1034', role: 'Talent Hunter', title: 'Mandatory Salary Band Validation For Multi-Region Roles', status: 'Open', priority: 'High Priority', topic: 'Pay Transparency', age: 'Yesterday' },
];

const CANNED = [
  'Confirm 48-hour reply clock',
  'Verify pay floor threshold',
  'Confirm free-forever Seeker access',
];

export function QueueDesk({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const [filter, setFilter] = useState('All');
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState('');
  const shown = QUEUE.filter((t) => filter === 'All' || t.status === filter);
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <TopNav active="All Tickets" />
        <DeskHeader title="Active Role & Account Queue" />
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <section aria-label="Ticket queue" style={{ ...card, flex: '1 1 360px', maxWidth: 480, padding: 16 }}>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', border: `1px solid ${CARD_BORDER}`, borderRadius: 999, padding: '0 16px', background: ON_ACCENT }}>
              <Icon name="search" />
              <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>Search tickets</span>
              <input style={{ ...input, border: 'none', padding: '12px 0' }} placeholder="Search ticket ID, topic, or member..." />
            </label>
            <div style={{ display: 'flex', gap: 8, margin: '14px 0', flexWrap: 'wrap' }}>
              {['All', 'Open', 'Waiting', 'Resolved'].map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                  style={{
                    ...ghostBtn, padding: '8px 18px', borderRadius: 999,
                    background: filter === f ? SAGE : CARD,
                    color: filter === f ? ON_ACCENT : TITLE,
                    border: `1px solid ${filter === f ? SAGE : CARD_BORDER}`,
                  }}>{f}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gap: 0 }}>
              {shown.map((t, i) => (
                <article key={t.ref} style={{
                  padding: '14px 12px', borderTop: `1px solid ${CARD_BORDER}`,
                  borderLeft: i === 0 ? `4px solid ${SAGE}` : '4px solid transparent',
                  background: i === 0 ? GREEN_BG : 'transparent', borderRadius: 8,
                }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <strong style={{ fontSize: 13.5 }}>{t.ref}</strong>
                    <span style={{ ...muted, fontSize: 13.5 }}>· {t.role}</span>
                    <span style={{ marginLeft: 'auto' }}>
                      <Pill bg={t.status === 'Open' ? ON_ACCENT : SAGE_TINT}
                        fg={t.status === 'Open' ? ORANGE : DEEP}>{t.status}</Pill>
                    </span>
                  </div>
                  <h3 style={{ fontFamily: serif, fontSize: 17.5, margin: '7px 0 6px', lineHeight: 1.3 }}>{t.title}</h3>
                  <p style={{ ...muted, fontSize: 13.5, margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                    <span>{t.priority} · {t.topic}</span><span>{t.age}</span>
                  </p>
                </article>
              ))}
              {shown.length === 0 && <p style={muted}>No tickets in this filter. The trail is clear.</p>}
            </div>
          </section>

          <section aria-label="Ticket detail desk" style={{ ...card, flex: '2 1 520px', padding: 24 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.2, fontSize: 12.5 }}>
                SEEKER SUPPORT
              </span>
              <span style={muted}>· #JH-1042</span>
              <Pill bg={SAGE_TINT} fg={DEEP}>Seeker · Free Forever</Pill>
              <label style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center', fontSize: 14 }}>
                Status
                <select defaultValue="Open" aria-label="Ticket status"
                  style={{ ...input, width: 'auto', padding: '8px 12px', borderRadius: 999, fontWeight: 700 }}>
                  {['Open', 'Waiting', 'Resolved'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            <h2 style={{ fontFamily: serif, fontSize: 30, lineHeight: 1.2, margin: '14px 0' }}>
              Pay Floor Filter Resetting On Saved Role Alerts
            </h2>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14,
              background: GREEN_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 16,
            }}>
              {([['schedule', 'Reply SLA', '48-Hour Clock Active'], ['label', 'Trail Area', 'Role Alerts'], ['flag', 'Priority', 'High Priority']] as const).map(([icon, k, v]) => (
                <div key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: SAGE, marginTop: 2 }}><Icon name={icon} /></span>
                  <div>
                    <div style={{ ...muted, fontSize: 11.5, fontWeight: 800, letterSpacing: 1 }}>{k.toUpperCase()}</div>
                    <div style={{ fontWeight: 700, marginTop: 3 }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
              <div style={{ border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 16 }}>
                <p style={{ margin: '0 0 6px' }}>
                  <strong>Marcus</strong> <Pill bg={SAGE_TINT} fg={DEEP}>Seeker</Pill>
                  <span style={{ ...muted, float: 'right', fontSize: 13.5 }}>Today at 9:48 AM</span>
                </p>
                <p style={{ margin: 0 }}>
                  When I save a daily digest alert with a minimum pay floor set,
                  the threshold clears back to any stated salary after I refresh
                  my saved trails page. I want to make sure only roles that
                  clear my floor appear in my morning summary.
                </p>
              </div>
              <div style={{ background: GREEN_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 16 }}>
                <p style={{ margin: '0 0 6px' }}>
                  <strong>Brian</strong> <Pill bg={CARD} fg={DEEP}>JobHunter07 Desk</Pill>
                  <span style={{ ...muted, float: 'right', fontSize: 13.5 }}>Today at 10:02 AM</span>
                </p>
                <p style={{ margin: 0 }}>
                  Thanks for flagging this cleanly, Marcus. We reproduced the
                  state reset on saved alert URLs when currency formatting loads
                  after initial mount. Our engineering patch is queued for
                  verification now.
                </p>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${CARD_BORDER}`, marginTop: 20, paddingTop: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'baseline' }}>
                <h3 style={{ margin: 0, fontSize: 16 }}>Draft Response</h3>
                <span style={{ ...muted, marginLeft: 'auto', fontSize: 13.5 }}>
                  Plain-English updates keep the trail moving
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
                {CANNED.map((c) => (
                  <button key={c} type="button" onClick={() => setDraft((d) => (d ? `${d} ${c}.` : `${c}.`))}
                    style={{ ...ghostBtn, padding: '8px 14px', borderRadius: 999, fontSize: 13.5 }}>
                    <Icon name="add_box" size={17} /> {c}
                  </button>
                ))}
              </div>
              <label style={{ display: 'block' }}>
                <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>Draft reply</span>
                <textarea value={draft} onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a clear update for Marcus..."
                  style={{ ...input, minHeight: 110, resize: 'vertical' }} />
              </label>
              <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                <button type="button" onClick={() => setToast('Ticket #JH-1042 resolved. Marcus has 14 days to reopen.')}
                  style={{ ...ghostBtn, borderRadius: 999, padding: '12px 22px' }}>
                  <Icon name="check_circle" /> Resolve Ticket
                </button>
                <button type="button" onClick={() => setToast('Reply sent to Marcus. Ticket marked Waiting.')}
                  style={{ ...primaryBtn, borderRadius: 999, marginLeft: 'auto' }}>
                  <Icon name="send" size={18} /> Send Reply &amp; Mark Waiting
                </button>
              </div>
            </div>
          </section>
        </div>
        <SupportFooter />
        {toast && <Toast message={toast} />}
      </div>
    </div>
  );
}

/* ---------------- Knowledge Base: Trailhead Field Guides ---------------- */

const GUIDES = [
  {
    tag: 'CORE THESIS', mins: '3 min guide', title: 'How The 48-Hour Reply Clock Works',
    plain: 'Why timely closure respects both Seekers and Talent Hunters, and how the clock runs on every ticket.',
  },
  {
    tag: 'SEEKERS · FREE FOREVER', mins: '4 min guide', title: 'Setting Hard Pay Floors On Saved Trails',
    plain: 'Filter out unstated compensation automatically and export your entire role history in Markdown or JSON.',
  },
  {
    tag: 'TALENT HUNTERS', mins: '5 min guide', title: 'Publishing Verified Multi-Region Pay Bands',
    plain: 'Structure clear zone-based salary floors so qualified candidates can self-select with confidence.',
  },
  {
    tag: 'RECRUITER PARTNERS', mins: '4 min guide', title: 'Collaborating Inside A Talent Hunter Workspace',
    plain: 'Recruiters are partners, never the enemy. Learn how shared role briefs and direct introductions work.',
  },
];

export function KnowledgeBase({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <TopNav active="Knowledge Base" />
        <DeskHeader title="Trailhead Field Guides" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 18 }}>
          {GUIDES.map((g) => (
            <article key={g.title} style={{ ...card, padding: 26, borderRadius: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.2, fontSize: 12 }}>{g.tag}</span>
                <span style={{ marginLeft: 'auto' }}><Pill bg={GREEN_BG} fg={DEEP}>{g.mins}</Pill></span>
              </div>
              <h2 style={{ fontFamily: serif, fontSize: 25, lineHeight: 1.25, margin: '14px 0 8px' }}>{g.title}</h2>
              <p style={{ ...muted, margin: 0, lineHeight: 1.55 }}>{g.plain}</p>
              <p style={{ borderTop: `1px solid ${CARD_BORDER}`, marginTop: 18, paddingTop: 14 }}>
                <a href="#queue" style={{ color: ORANGE, fontWeight: 700, textDecoration: 'none' }}>
                  Return to ticket queue <Icon name="arrow_forward" size={17} />
                </a>
              </p>
            </article>
          ))}
        </div>
        <SupportFooter />
      </div>
    </div>
  );
}

/* ---------------- Quick New Ticket modal (admin variant) ---------------- */

export function QuickNewTicket({ variant = 'public', theme, preset, palette, mode, radius, density, font, ...colorProps }: { variant?: 'public' | 'admin'; theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const [role, setRole] = useState('Seeker');
  const [priority, setPriority] = useState('Normal');
  const [toast, setToast] = useState('');
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <TopNav active="Knowledge Base" />
        <div style={{
          background: 'rgba(30, 58, 44, 0.28)', borderRadius: 20, padding: '36px 16px',
        }}>
          <div role="dialog" aria-label="Open a new support request" style={{
            ...card, maxWidth: 720, margin: '0 auto', borderRadius: 20, padding: 30,
            boxShadow: '0 24px 60px rgba(30, 58, 44, 0.35)',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <p style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.4, fontSize: 12, margin: '0 0 4px' }}>
                  OPEN A NEW SUPPORT REQUEST
                </p>
                <h1 style={{ fontFamily: serif, fontSize: 32, margin: 0 }}>How Can We Help With The Hunt?</h1>
              </div>
              <button type="button" aria-label="Close" style={{
                ...ghostBtn, marginLeft: 'auto', borderRadius: 999, width: 40, height: 40, padding: 0,
              }}><Icon name="close" /></button>
            </div>

            <span style={label}>Your Role In The Hunt</span>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['Seeker', 'Talent Hunter', 'Recruiter Partner'].map((r) => (
                <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}
                  style={{
                    ...ghostBtn, flex: '1 1 160px', padding: '13px 10px', borderRadius: 12, fontWeight: 700,
                    background: role === r ? SAGE : CARD,
                    color: role === r ? ON_ACCENT : TITLE,
                    border: `1px solid ${role === r ? SAGE : CARD_BORDER}`,
                  }}>{r}</button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              <div>
                <label style={label} htmlFor="qt-name">Your Name</label>
                <input id="qt-name" style={input} placeholder="First name is plenty" />
              </div>
              <div>
                <label style={label} htmlFor="qt-type">Ticket Type</label>
                <select id="qt-type" style={input} defaultValue="Bug">
                  {TICKET_TYPES.map((t) => <option key={t.name}>{t.name}</option>)}
                </select>
              </div>
            </div>

            <label style={label} htmlFor="qt-email">Email For Updates (Preferred)</label>
            <input id="qt-email" style={input} type="email" placeholder="you@domain.com" />
            <p style={{ ...muted, fontSize: 13.5, margin: '6px 0 0' }}>
              Email is fastest. LinkedIn, X, or Slack work too. No phone number needed, ever.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <label style={{ ...label, flex: 1 }} htmlFor="qt-subject">Subject</label>
              <span style={{ ...muted, fontSize: 13.5 }}>Suggested urgency:</span>
              {['Normal', 'High'].map((pr) => (
                <button key={pr} type="button" aria-pressed={priority === pr} onClick={() => setPriority(pr)}
                  style={{
                    ...ghostBtn, padding: '5px 14px', borderRadius: 999, fontSize: 13.5,
                    border: `2px solid ${priority === pr ? ORANGE : CARD_BORDER}`,
                    color: priority === pr ? ORANGE : TITLE,
                  }}>{pr}</button>
              ))}
            </div>
            <input id="qt-subject" style={input} placeholder="Short summary of what needs attention" />
            <p style={{ ...muted, fontSize: 13, margin: '6px 0 0' }}>
              Triage sets the real severity. Marking High never jumps a blocked user.
            </p>

            {variant === 'admin' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
                <div>
                  <label style={label} htmlFor="qt-lane">Lane</label>
                  <select id="qt-lane" style={input} defaultValue="Next">
                    {['Now', 'Next', 'Later', 'Watch', 'Admin Help', 'Waiting On User'].map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label style={label} htmlFor="qt-source">Source</label>
                  <select id="qt-source" style={input} defaultValue="Public Form">
                    {['Public Form', 'LinkedIn DM', 'X', 'Slack', 'Feedback Votes', 'Clarity Signal', 'Email'].map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>
                <div>
                  <label style={label} htmlFor="qt-people">People Affected</label>
                  <input id="qt-people" style={input} type="number" defaultValue={1} min={1} />
                </div>
              </div>
            )}
            <label style={label} htmlFor="qt-details">Details</label>
            <textarea id="qt-details" style={{ ...input, minHeight: 110, resize: 'vertical' }}
              placeholder="Share the role link, pay floor rule, or workspace detail..." />

            <div style={{ display: 'flex', gap: 10, marginTop: 22, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button type="button" style={{ ...ghostBtn, borderRadius: 999, padding: '12px 24px' }}>Cancel</button>
              <button type="button" onClick={() => setToast('Support request submitted. First reply within 48 hours, 24/7 clock.')}
                style={{ ...primaryBtn, borderRadius: 999, padding: '13px 28px' }}>
                <Icon name="check" /> Submit Request
              </button>
            </div>
          </div>
        </div>
        <SupportFooter />
        {toast && <Toast message={toast} />}
      </div>
    </div>
  );
}

/* ---------------- Ticket drawer (admin triage overview) ---------------- */

export function TicketDrawer({ theme, preset, palette, mode, radius, density, font, ...colorProps }: { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const t = TICKET_ONE;
  const [lane, setLane] = useState('Watch');
  const [toast, setToast] = useState('');
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <TopNav active="All Tickets" />
        <DeskHeader title="Ticket Pipeline" />
        <p style={{ ...muted, maxWidth: 640 }}>
          The drawer opens over the lanes. Lane, score, people, and clock stay
          in view while Brian or Tom works the ticket.
        </p>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', opacity: 0.45 }} aria-hidden="true">
          <Lane name="Now" rule="Gates + 80 And Up" tickets={NOW} />
          <Lane name="Watch" rule="Under 40 + Feature Requests" tickets={WATCH} />
        </div>

        <aside aria-label="Ticket drawer" style={{
          position: 'absolute', top: 0, right: 0, width: 'min(480px, 94vw)',
          background: ON_ACCENT, border: `1px solid ${CARD_BORDER}`, borderRadius: 20,
          padding: 24, boxShadow: '0 24px 60px rgba(24, 38, 30, 0.30)', boxSizing: 'border-box',
        }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
            <SeverityPill sev={t.sev} />
            <Pill bg={ORANGE} fg={ON_ACCENT}>Bug</Pill>
            <button type="button" aria-label="Close drawer" style={{
              ...ghostBtn, marginLeft: 'auto', borderRadius: 999, width: 38, height: 38, padding: 0,
            }}><Icon name="close" /></button>
          </div>
          <h2 style={{ fontFamily: serif, fontSize: 26, lineHeight: 1.25, margin: '14px 0 6px', color: TITLE }}>
            {t.title}
          </h2>
          <p style={{ ...muted, margin: '0 0 16px', fontSize: 14 }}>
            <Icon name="work" size={16} /> LinkedIn DM · Benjamin, first name only ·
            received Dec 22, 5:32 PM ET
          </p>

          <span style={{ ...label, marginTop: 0 }}>Lane</span>
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            {['Now', 'Next', 'Later', 'Watch', 'Admin Help', 'Waiting On User'].map((l) => (
              <button key={l} type="button" aria-pressed={lane === l} onClick={() => setLane(l)}
                style={{
                  ...ghostBtn, padding: '7px 13px', borderRadius: 999, fontSize: 13,
                  background: lane === l ? SAGE : ON_ACCENT,
                  color: lane === l ? ON_ACCENT : TITLE,
                  border: `1px solid ${lane === l ? SAGE : CARD_BORDER}`,
                }}>{l}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, margin: '18px 0' }}>
            {[['Triage Score', '34/100'], ['People Affected', '1'], ['48-Hour Clock', 'Replied 4h 12m']].map(([k, v]) => (
              <div key={k} style={{ background: PALE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 12 }}>
                <div style={{ ...muted, fontSize: 11, fontWeight: 800, letterSpacing: 0.8 }}>{k.toUpperCase()}</div>
                <div style={{ fontWeight: 800, fontSize: 17, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>
          <SegmentedScore ticket={t} />

          <h3 style={{ fontFamily: serif, fontSize: 19, margin: '20px 0 8px', color: TITLE }}>Notes</h3>
          <div style={{ display: 'grid', gap: 10 }}>
            <div style={{ background: PALE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 13 }}>
              <p style={{ margin: '0 0 3px' }}><strong>Tom</strong> <span style={muted}>· Dec 22, 9:31 PM ET</span></p>
              <p style={{ margin: 0, fontSize: 14.5 }}>
                Reproduced. Quick-win slot: contrast fix under one hour.
                bot:tom claimed, bot:qa verifies after the fix.
              </p>
            </div>
            <div style={{ border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 13 }}>
              <p style={{ margin: '0 0 3px' }}><strong>Brian</strong> <span style={muted}>· Dec 22, 9:40 PM ET</span></p>
              <p style={{ margin: 0, fontSize: 14.5 }}>
                First real ticket. Fix it, verify live, reply in the same
                LinkedIn thread.
              </p>
            </div>
          </div>

          <label style={label} htmlFor="drawer-reply">Admin Reply</label>
          <textarea id="drawer-reply" style={{ ...input, minHeight: 96, resize: 'vertical' }}
            placeholder="Write a clear update for Benjamin..." />
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => setToast('Ticket #1 resolved. Benjamin has 14 days to reopen.')}
              style={{ ...ghostBtn, borderRadius: 999, padding: '11px 20px' }}>
              <Icon name="check_circle" /> Resolve
            </button>
            <button type="button" onClick={() => setToast('Reply sent to Benjamin on LinkedIn.')}
              style={{ ...primaryBtn, borderRadius: 999, marginLeft: 'auto', padding: '12px 22px' }}>
              <Icon name="send" size={18} /> Send Reply
            </button>
          </div>
        </aside>
        {toast && <Toast message={toast} />}
      </div>
    </div>
  );
}

/* ---------------- Phone bottom nav (neutral-first variant) ---------------- */

export function PhoneBottomNav({ theme, preset, palette, mode, radius, density, font, ...colorProps }:
  { theme?: SupportThemeOptions; preset?: string; palette?: SupportThemeOptions['palette']; mode?: SupportThemeOptions['mode']; radius?: number; density?: SupportThemeOptions['density']; font?: SupportThemeOptions['font'] } & SupportColorProps) {
  const [active, setActive] = useState('Track');
  const items: [keyof typeof ICON_PATHS, string][] = [
    ['explore', 'Guides'], ['add', 'New Request'], ['schedule', 'Track'], ['person', 'Account'],
  ];
  return (
    <div style={{ ...page, ...themeVars({ preset, palette, mode, radius, density, font, ...theme, ...colorProps }) }}>
      <div style={{ maxWidth: 390, margin: '0 auto' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM" />
        <div style={card}>
          <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
          <h1 style={{ ...h1, fontSize: 26, marginTop: 12 }}>Working On It</h1>
          <p style={{ ...muted, marginTop: 0 }}>
            Bounty landing promise cards. First reply in 4h 12m, inside the
            48-hour clock that runs 24/7 continuous.
          </p>
          <StatusTimeline current={2} />
        </div>
        <nav aria-label="Support" style={{
          position: 'sticky', bottom: 12, marginTop: 18, display: 'flex',
          background: CARD, border: `1px solid ${CARD_BORDER}`, borderRadius: 999,
          padding: 6, boxShadow: '0 14px 36px rgba(24, 38, 30, 0.22)',
        }}>
          {items.map(([icon, name]) => (
            <button key={name} type="button" aria-pressed={active === name} onClick={() => setActive(name)}
              style={{
                flex: 1, border: 'none', cursor: 'pointer', fontFamily: font,
                background: active === name ? SAGE : 'transparent',
                color: active === name ? ON_ACCENT : META,
                borderRadius: 999, padding: '9px 2px', fontSize: 12, fontWeight: 700,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              }}>
              <Icon name={icon} size={20} /> {name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

/* ---------------- Theme Maker: presets, dropdown, 3-step wizard ----------------
 * Gemini #4 (Brian Dec 22, 2026 10:52 PM ET). Same token model and flow
 * as the Support app Settings Theme tab; liftable to every site's user
 * Settings -> Theme. Admin default = public/guest theme; a user's own
 * pick (preset or custom) is their per-user preference and wins. */

export interface CustomTheme {
  id: string; name: string; radius: number; tokens: ThemeTokens;
}

const BASE_PICKERS: [ThemeTokenKey, string][] = [
  ['canvas', 'Canvas'], ['card', 'Card'], ['recessed', 'Recessed'],
  ['border', 'Border'], ['ink', 'Ink'], ['muted', 'Muted'],
];
const ACCENT_PICKERS: [ThemeTokenKey, string][] = [
  ['cta', 'Primary CTA'], ['secondary', 'Slate Accent'],
  ['sage', 'Sage Accent'], ['ochre', 'Ochre Accent'], ['plum', 'Plum Accent'],
];

export function ThemePreviews({ tokens, radius }: { tokens: ThemeTokens; radius: number }) {
  const vars = themeVars({ customTokens: tokens, radius });
  const preview: CSSProperties = {
    background: 'var(--jh-canvas)', border: '1px solid var(--jh-border)',
    borderRadius: 'var(--jh-radius)', padding: 16,
  };
  const inner: CSSProperties = {
    background: 'var(--jh-card)', border: '1px solid var(--jh-border)',
    borderRadius: 'var(--jh-radius)', padding: 16, color: 'var(--jh-ink)',
    fontFamily: font,
  };
  const h4: CSSProperties = {
    margin: '0 0 12px', fontFamily: font, fontSize: 12,
    letterSpacing: 1.5, color: 'var(--jh-muted)', textTransform: 'uppercase',
  };
  const pillBtn = (bg: string, fg: string): CSSProperties => ({
    background: bg, color: fg, borderRadius: 999, padding: '9px 20px',
    fontWeight: 700, fontFamily: font, display: 'inline-block',
  });
  return (
    <div style={{ ...vars, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
      <section style={preview} aria-label="Preview Header">
        <h4 style={h4}>Preview · Header</h4>
        <div style={{ ...inner, borderBottom: '2px solid var(--jh-cta)' }}>
          <strong style={{ fontFamily: serif, fontSize: 18 }}>JobHunter07</strong>
          <span style={{ ...pillBtn('var(--jh-cta)', 'var(--jh-card)'), float: 'right', padding: '6px 16px' }}>New Ticket</span>
        </div>
      </section>
      <section style={preview} aria-label="Preview Ticket Card">
        <h4 style={h4}>Preview · Ticket Card</h4>
        <div style={inner}>
          <span style={{ color: 'var(--jh-muted)' }}>#JH-1042</span>
          <span style={{ float: 'right', color: 'var(--jh-sage)', fontWeight: 700 }}>Matching</span>
          <p style={{ margin: '8px 0 0' }}><strong>Pay Floor Filter Resetting On Saved Role Alerts</strong></p>
        </div>
      </section>
      <section style={preview} aria-label="Preview Stats and Mix">
        <h4 style={h4}>Preview · Stats &amp; Mix</h4>
        <div style={inner}>
          {[['var(--jh-secondary)', '82%'], ['var(--jh-ochre)', '54%'], ['var(--jh-plum)', '36%']]
            .map(([bg, width]) => (
              <div key={bg} style={{ height: 10, borderRadius: 999, background: bg, width, margin: '8px 0' }} />
            ))}
        </div>
      </section>
      <section style={preview} aria-label="Preview Buttons">
        <h4 style={h4}>Preview · Buttons</h4>
        <div style={inner}>
          <span style={pillBtn('var(--jh-cta)', 'var(--jh-card)')}>Primary CTA</span>{' '}
          <span style={pillBtn('var(--jh-secondary)', 'var(--jh-card)')}>Secondary</span>{' '}
          <span style={pillBtn('var(--jh-recessed)', 'var(--jh-ink)')}>Neutral</span>
        </div>
      </section>
    </div>
  );
}

export function ThemeMaker({ initialPreset = 'balanced-stone', mode = 'light' }:
  { initialPreset?: string; mode?: 'light' | 'dark' }) {
  const [customs, setCustoms] = useState<CustomTheme[]>([]);
  const [selectedId, setSelectedId] = useState(initialPreset);
  const [draft, setDraft] = useState<{ tokens: ThemeTokens; radius: number } | null>(null);
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [savedNote, setSavedNote] = useState('');

  const all: { id: string; label: string; radius: number; tokens: ThemeTokens }[] = [
    ...Object.entries(PRESET_THEMES).map(([id, preset]) => ({
      id, label: preset.label, radius: preset.radius,
      tokens: mode === 'dark' ? preset.darkTokens : preset.tokens,
    })),
    ...customs.map((c) => ({ id: c.id, label: c.name, radius: c.radius, tokens: c.tokens })),
  ];
  const selected = all.find((t) => t.id === selectedId) ?? all[0];
  const shown = draft ?? { tokens: selected.tokens, radius: selected.radius };
  const warnings = themeContrastWarnings(shown.tokens);
  const swatches = [selected.tokens.card, selected.tokens.cta,
    selected.tokens.secondary, selected.tokens.ochre, selected.tokens.plum];

  const openMaker = () => {
    if (draft) { setDraft(null); return; }
    setDraft({ tokens: { ...selected.tokens }, radius: selected.radius });
    setName(`${selected.label} Custom`);
    setStep(1); setSavedNote('');
  };
  const save = () => {
    if (!draft || !name.trim()) return;
    let id = 'custom-' + name.trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (id === 'custom-') id = 'custom-theme';
    let unique = id; let n = 2;
    while (customs.some((c) => c.id === unique)) unique = `${id}-${n++}`;
    setCustoms((c) => [...c, { id: unique, name: name.trim(), radius: draft.radius, tokens: draft.tokens }]);
    setSelectedId(unique);
    setDraft(null);
    setSavedNote(`Theme ${name.trim()} saved — added to the dropdown and selected. In the app it persists in settings, versioned and audited.`);
  };
  const picker = ([key, labelText]: [ThemeTokenKey, string]) => (
    <div key={key} style={{
      display: 'flex', alignItems: 'center', gap: 12, background: PALE,
      border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: '12px 16px',
      fontFamily: font, fontWeight: 700,
    }}>
      <span style={{ flex: 1 }}>{labelText}</span>
      <input type="text" aria-label={`${labelText} hex`} value={draft?.tokens[key] ?? ''}
        onChange={(e) => {
          const value = e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`;
          if (/^#[0-9a-fA-F]{6}$/.test(value) && draft) {
            setDraft({ ...draft, tokens: { ...draft.tokens, [key]: value.toUpperCase() } });
          }
        }}
        style={{ width: 92, padding: '8px 10px', borderRadius: 10, border: `1px solid ${CARD_BORDER}`, background: CARD, color: TITLE, fontFamily: font, fontSize: 13 }} />
      <input type="color" aria-label={labelText} value={draft?.tokens[key] ?? '#FFFFFF'}
        onChange={(e) => draft && setDraft({
          ...draft, tokens: { ...draft.tokens, [key]: e.target.value.toUpperCase() },
        })}
        style={{ width: 46, height: 40, padding: 2, border: `1px solid ${CARD_BORDER}`, borderRadius: 999, background: CARD, cursor: 'pointer' }} />
    </div>
  );

  return (
    <div>
      <section style={card} aria-label="Theme picker">
        <div style={{ display: 'flex', gap: 16, alignItems: 'end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <label htmlFor="support-theme-preset" style={{ ...label, marginTop: 0 }}>
              Select Theme From Dropdown
            </label>
            <select id="support-theme-preset" value={selectedId}
              onChange={(e) => { setSelectedId(e.target.value); setDraft(null); }}
              style={{ ...input, background: PALE }}>
              {all.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
          <span aria-label="Theme swatch preview" style={{
            display: 'inline-flex', gap: 6, background: PALE,
            border: `1px solid ${CARD_BORDER}`, borderRadius: 999, padding: '8px 12px',
          }}>
            {swatches.map((c, i) => (
              <span key={i} style={{
                width: 20, height: 20, borderRadius: 999, background: c,
                border: `1px solid ${CARD_BORDER}`, display: 'inline-block',
              }} />
            ))}
          </span>
          <button type="button" onClick={openMaker} style={{ ...primaryBtn, borderRadius: 999 }}>
            {draft ? '+ Close Theme Wizard' : '+ Create Own Theme'}
          </button>
        </div>
        {savedNote && <p style={{ ...muted, marginBottom: 0 }}>{savedNote}</p>}
      </section>

      {draft && (
        <section aria-label="Theme Maker Wizard" style={{
          border: '2px solid var(--jh-secondary)', borderRadius: 'var(--jh-radius)',
          background: CARD, padding: 22, marginTop: 18,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <p style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.2, fontSize: 12, margin: 0 }}>
                THEME MAKER WIZARD · STEP {step} OF 3
              </p>
              <h3 style={{ ...h2, marginTop: 6 }}>
                {['Base Colors', 'Accents & Radius', 'Name & Save'][step - 1]}
              </h3>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3].map((i) => (
                <span key={i} style={{
                  background: i === step ? 'var(--jh-secondary)' : PALE,
                  color: i === step ? CARD : META, borderRadius: 999,
                  padding: '6px 16px', fontFamily: font, fontWeight: 700, fontSize: 13,
                }}>Step {i}</span>
              ))}
            </div>
          </div>
          {step === 1 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
              {BASE_PICKERS.map(picker)}
            </div>
          )}
          {step === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
              {ACCENT_PICKERS.map(picker)}
              <div style={{
                background: PALE, border: `1px solid ${CARD_BORDER}`,
                borderRadius: 14, padding: '12px 16px', fontFamily: font, fontWeight: 700,
              }}>
                <label htmlFor="support-maker-radius">Corner Radius: {draft.radius}px</label>
                <input id="support-maker-radius" type="range" min={10} max={26} step={1}
                  value={draft.radius}
                  onChange={(e) => setDraft({ ...draft, radius: Number(e.target.value) })}
                  style={{ width: '100%' }} />
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <label htmlFor="support-maker-name" style={label}>Theme Name</label>
              <input id="support-maker-name" value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Slate Dispatch Custom"
                style={{ ...input, background: PALE, maxWidth: 420 }} />
              <p style={muted}>
                Saving adds it to the dropdown and selects it. In Support it
                persists in the settings store, versioned and audited.
              </p>
            </div>
          )}
          {warnings.length > 0 && (
            <p role="alert" style={{ color: RED, fontFamily: font, fontWeight: 700 }}>
              Contrast warning: {warnings.join(' ')}
            </p>
          )}
          <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => setDraft(null)} style={ghostBtn}>Cancel</button>
            {step > 1 && (
              <button type="button" onClick={() => setStep(step - 1)} style={ghostBtn}>Back</button>
            )}
            <span style={{ flex: 1 }} />
            {step < 3
              ? <button type="button" onClick={() => setStep(step + 1)} style={{ ...primaryBtn, background: 'var(--jh-secondary)' }}>Next Step</button>
              : <button type="button" onClick={save} style={primaryBtn}>Save As Theme</button>}
          </div>
        </section>
      )}

      <div style={{ marginTop: 18 }}>
        <ThemePreviews tokens={shown.tokens} radius={shown.radius} />
      </div>
    </div>
  );
}

export function ThemeMakerPage({ preset, palette, mode, radius, density, font: fontPairing, ...colorProps }:
  SupportThemeOptions & SupportColorProps) {
  const initial = preset ?? (palette && PRESET_THEMES[palette] ? palette
    : palette ? LEGACY_PALETTES[palette] : 'balanced-stone');
  return (
    <div style={{ ...page, ...themeVars({ preset: initial, mode, radius, density, font: fontPairing, ...colorProps }) }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <SupportLockup subline="SUPPORT.JOBHUNTER07.COM · BRIAN ONLY" />
        <p style={{ color: ORANGE, fontWeight: 800, letterSpacing: 1.2, fontSize: 12, margin: 0 }}>
          ADMIN SETTINGS · AUDITABLE
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h1 style={h1}>Theme &amp; Brand Surfaces</h1>
          <span style={{
            display: 'inline-flex', gap: 4, background: PALE,
            border: `1px solid ${CARD_BORDER}`, borderRadius: 999, padding: 4, fontFamily: font, fontWeight: 700,
          }}>
            <span style={{ padding: '9px 20px', color: META }}>Triage Rules</span>
            <span style={{ padding: '9px 20px', background: TITLE, color: PAGE_BG, borderRadius: 999 }}>Theme</span>
          </span>
        </div>
        <p style={{ ...muted, maxWidth: 760 }}>
          Balanced Stone, Sage Trailhead, Slate Dispatch, and Dark presets,
          plus your own from the Theme Maker. This admin pick is the
          public/guest default; every user can override it in their own
          Settings → Theme, and their preference wins for them.
        </p>
        <ThemeMaker initialPreset={initial} mode={mode ?? 'light'} />
        <SupportFooter />
      </div>
    </div>
  );
}

/* ---------------- Theme export: pick colors, copy token JSON ---------------- */

const EXPORT_COLORS: [keyof SupportColorProps, string][] = [
  ['colorPage', 'Canvas'], ['colorCard', 'Card'],
  ['colorRecessed', 'Recessed'], ['colorBorder', 'Border'],
  ['colorInk', 'Ink'], ['colorMeta', 'Muted'],
  ['colorCta', 'Primary CTA'], ['colorSlate', 'Slate Accent'],
  ['colorSage', 'Sage Accent'], ['colorOchre', 'Ochre Accent'],
  ['colorPlum', 'Plum Accent'],
];
const EXPORT_TOKEN: Partial<Record<keyof SupportColorProps, ThemeTokenKey>> = {
  colorPage: 'canvas', colorCard: 'card', colorRecessed: 'recessed',
  colorBorder: 'border', colorInk: 'ink', colorMeta: 'muted',
  colorCta: 'cta', colorSlate: 'secondary', colorSage: 'sage',
  colorOchre: 'ochre', colorPlum: 'plum',
};

export function ThemeExport({ theme, preset: presetProp, palette, mode: modeProp, radius, density, font, ...colorProps }:
  SupportThemeOptions & SupportColorProps & { theme?: SupportThemeOptions }) {
  const initialPreset = presetProp ?? (palette && PRESET_THEMES[palette]
    ? palette : palette ? LEGACY_PALETTES[palette] : 'balanced-stone');
  const [preset, setPreset] = useState(initialPreset);
  const [colors, setColors] = useState<Partial<Record<keyof SupportColorProps, string>>>({});
  const [copied, setCopied] = useState(false);
  const presetTheme = PRESET_THEMES[preset] ?? PRESET_THEMES['balanced-stone'];
  const mode = modeProp ?? (preset === 'dark' ? 'dark' : 'light');
  const baseTokens = mode === 'dark' ? presetTheme.darkTokens : presetTheme.tokens;
  const effective: SupportThemeOptions & SupportColorProps = {
    preset, mode, radius: radius ?? presetTheme.radius,
    density: density ?? 'comfortable', font: font ?? 'serif-sans',
    ...theme, ...colorProps, ...colors,
  };
  const tokens = Object.fromEntries(THEME_TOKEN_KEYS.map((key) => {
    const prop = EXPORT_COLORS.find(([p]) => EXPORT_TOKEN[p] === key)?.[0];
    return [`--jh-${key}`, (prop ? colors[prop] ?? colorProps[prop] : undefined) ?? baseTokens[key]];
  }));
  const json = JSON.stringify({
    name: preset, label: presetTheme.label, preset, mode,
    radius: effective.radius, density: effective.density, font: effective.font,
    tokens: { ...tokens, '--jh-radius': `${effective.radius}px` },
  }, null, 2);
  const copy = async () => {
    try { await navigator.clipboard.writeText(json); } catch { /* textarea below is the fallback */ }
    setCopied(true);
  };
  return (
    <div style={{ ...page, ...themeVars(effective) }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <TopNav active="All Tickets" />
        <DeskHeader title="Theme Export" />
        <p style={{ ...muted, maxWidth: 720 }}>
          Every Support color is changeable. Pick Balanced Stone, Sage
          Trailhead, Slate Dispatch, or Dark, tune any --jh-* token, watch
          the preview live, then copy the token JSON. The pick becomes the
          admin public/guest default in Support settings; users override it
          in their own Settings → Theme.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '16px 0' }}>
          {Object.entries(PRESET_THEMES).map(([presetId, presetTheme]) => (
            <button key={presetId} type="button" aria-pressed={preset === presetId}
              onClick={() => { setPreset(presetId); setColors({}); }}
              style={{
                ...ghostBtn, borderRadius: 999, padding: '10px 22px',
                background: preset === presetId ? SAGE : CARD,
                color: preset === presetId ? ON_ACCENT : TITLE,
                border: `1px solid ${preset === presetId ? SAGE : CARD_BORDER}`,
              }}>{presetTheme.label}</button>
          ))}
          <button type="button" onClick={copy} style={{ ...primaryBtn, borderRadius: 999, marginLeft: 'auto' }}>
            <Icon name="check" /> {copied ? 'Copied Token JSON' : 'Copy Token JSON'}
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18, alignItems: 'start' }}>
          <section style={card} aria-label="Color tokens">
            <h2 style={h2}>Every Color, Changeable</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
              {EXPORT_COLORS.map(([key, name]) => (
                <label key={key} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5 }}>
                  <input type="color" aria-label={name}
                    value={colors[key] ?? colorProps[key] ?? baseTokens[EXPORT_TOKEN[key] as ThemeTokenKey]}
                    onChange={(e) => setColors((c) => ({ ...c, [key]: e.target.value }))}
                    style={{ width: 38, height: 30, border: `1px solid ${CARD_BORDER}`, borderRadius: 8, padding: 2, background: CARD }} />
                  {name}
                </label>
              ))}
            </div>
          </section>
          <div style={{ display: 'grid', gap: 16 }}>
            <section style={card} aria-label="Live preview">
              <h2 style={h2}>Live Preview</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Pill bg="var(--sp-typeBug)" fg={ON_ACCENT}>Bug</Pill>
                <Pill bg="var(--sp-typePrivacy)" fg={ON_ACCENT}>Privacy</Pill>
                <Pill bg="var(--sp-typeMatching)" fg={ON_ACCENT}>Matching</Pill>
                <Pill bg="var(--sp-laneAdminHelp)" fg={ON_ACCENT}>Admin Help</Pill>
              </div>
              <p style={{ margin: '14px 0 4px' }}><strong>Ticket #1</strong> · Bounty promise cards</p>
              <p style={{ ...muted, margin: 0, fontSize: 14 }}>
                Canvas, card, recessed, border, ink, muted, CTA, secondary,
                sage, ochre, and plum all follow the --jh-* tokens.
              </p>
              <button type="button" style={{ ...primaryBtn, borderRadius: 999, marginTop: 14 }}>
                <Icon name="add" /> New Support Request
              </button>
            </section>
            <label style={{ display: 'block' }}>
              <span style={label}>Token JSON</span>
              <textarea readOnly value={json} aria-label="Token JSON export"
                style={{ ...input, minHeight: 260, fontFamily: 'ui-monospace, monospace', fontSize: 12.5 }} />
            </label>
          </div>
        </div>
        <SupportFooter />
      </div>
    </div>
  );
}
