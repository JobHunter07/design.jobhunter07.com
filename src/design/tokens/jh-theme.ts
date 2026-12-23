/**
 * Shared --jh-* theme token model (Brian, Dec 22 2026, plans#11).
 *
 * ONE token model everywhere: the themes hub (themes.jobhunter07.com),
 * every site's Settings -> Theme, the Support section, and the one
 * Admin-controlled global public theme. A theme is a named token set:
 * 11 colors + radius + density + font pairing. Components consume the
 * CSS custom properties only; a raw hex in a component is a bug.
 *
 * Preset values match the Support theme system (Gemini theme settings,
 * Dec 22) so a preset looks the same on every site.
 */

export const JH_TOKEN_KEYS = [
  'canvas', 'card', 'recessed', 'border', 'ink', 'muted',
  'cta', 'secondary', 'sage', 'ochre', 'plum',
] as const;
export type JhTokenKey = (typeof JH_TOKEN_KEYS)[number];
export type JhTokens = Record<JhTokenKey, string>;

export const JH_BASE_TOKEN_KEYS = [
  'canvas', 'card', 'recessed', 'border', 'ink', 'muted',
] as const;
export const JH_ACCENT_TOKEN_KEYS = [
  'cta', 'secondary', 'sage', 'ochre', 'plum',
] as const;

export const JH_RADIUS_MIN = 10;
export const JH_RADIUS_MAX = 26;
export const JH_DENSITIES = ['compact', 'comfortable', 'roomy'] as const;
export type JhDensity = (typeof JH_DENSITIES)[number];
export const JH_FONT_PAIRINGS = ['serif-sans', 'sans-sans', 'serif-serif'] as const;
export type JhFontPairing = (typeof JH_FONT_PAIRINGS)[number];

export interface JhTheme {
  name: string;
  tokens: JhTokens;
  radius: number;
  density: JhDensity;
  font: JhFontPairing;
  /** Optional preset copy/motif (Christmas gift preset, themes#7). */
  description?: string;
  motif?: 'snow';
  /** Opt-in presets are selectable only — never a default. */
  optIn?: boolean;
}

export const JH_PRESETS: Record<string, JhTheme> = {
  'balanced-stone': {
    name: 'Balanced Stone', radius: 20, density: 'comfortable', font: 'serif-sans',
    tokens: {
      canvas: '#F7F6F3', card: '#FFFFFF', recessed: '#F1EFEA', border: '#E2DFD9',
      ink: '#1C1B19', muted: '#5C5954', cta: '#C75109', secondary: '#4A607A',
      sage: '#446B54', ochre: '#B57A1C', plum: '#6E5873',
    },
  },
  'sage-trailhead': {
    name: 'Sage Trailhead', radius: 20, density: 'comfortable', font: 'serif-sans',
    tokens: {
      canvas: '#F5F7F6', card: '#FFFFFF', recessed: '#F5F9F6', border: '#C9DCCF',
      ink: '#18261E', muted: '#5B6B62', cta: '#C75109', secondary: '#4A607A',
      sage: '#446B54', ochre: '#B57A1C', plum: '#6E5873',
    },
  },
  'slate-dispatch': {
    name: 'Slate Dispatch', radius: 16, density: 'compact', font: 'sans-sans',
    tokens: {
      canvas: '#F3F5F7', card: '#FFFFFF', recessed: '#E9EEF2', border: '#CFD8E0',
      ink: '#172029', muted: '#536270', cta: '#C75109', secondary: '#3B5875',
      sage: '#446B54', ochre: '#B57A1C', plum: '#5C5373',
    },
  },
  // Christmas (Brian Dec 23 2026, themes#7): pine/sage + orange-gold,
  // snow motif, opt-in only — JH_DEFAULT_THEME stays Sage Trailhead.
  'give-the-gift-of-hunting': {
    name: 'Give the Gift of Hunting', radius: 20, density: 'comfortable',
    font: 'serif-sans', motif: 'snow', optIn: true,
    description: 'Give the Gift of Hunting — help keep seekers free forever. Pine, sage and orange-gold under fresh snow.',
    tokens: {
      canvas: '#F7FAF5', card: '#FFFFFF', recessed: '#E3EFE2', border: '#A9C6AE',
      ink: '#10231A', muted: '#3F5A48', cta: '#B84A06', secondary: '#2F5D50',
      sage: '#2E6B45', ochre: '#8A5A00', plum: '#7A2E35',
    },
  },
  dark: {
    name: 'Dark', radius: 20, density: 'comfortable', font: 'serif-sans',
    tokens: {
      canvas: '#161615', card: '#22211F', recessed: '#2A2926', border: '#3A3833',
      ink: '#F4F1EA', muted: '#C9C4BA', cta: '#C75109', secondary: '#A9BED6',
      sage: '#9DBFA8', ochre: '#E3B76B', plum: '#CBB3D6',
    },
  },
};

/** Untouched users see no change: this is the fallback default preset. */
export const JH_DEFAULT_THEME: JhTheme = JH_PRESETS['sage-trailhead'];

const HEX = /^#[0-9a-fA-F]{6}$/;
export function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && HEX.test(value);
}

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(hex.slice(1 + i, 3 + i), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio, measured never eyeballed. 0 for invalid input. */
export function contrastRatio(a: string, b: string): number {
  if (!isHexColor(a) || !isHexColor(b)) return 0;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export interface ContrastProblem {
  pair: string;
  ratio: number;
  message: string;
}

/**
 * Contrast guardrail (plans#11): body text pairs must reach 4.5:1.
 * Returns plain-words problems; Save stays blocked while any exist.
 */
export function contrastProblems(theme: JhTheme): ContrastProblem[] {
  const pairs: Array<[string, JhTokenKey, JhTokenKey]> = [
    ['Main text on cards', 'ink', 'card'],
    ['Main text on the page', 'ink', 'canvas'],
    ['Small text on cards', 'muted', 'card'],
    ['Small text on the page', 'muted', 'canvas'],
  ];
  const problems: ContrastProblem[] = [];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(theme.tokens[fg], theme.tokens[bg]);
    if (ratio < 4.5) {
      problems.push({
        pair: `${fg} on ${bg}`,
        ratio: Math.round(ratio * 100) / 100,
        message: `${label} would be hard to read (${ratio.toFixed(2)}:1, needs 4.5:1).`,
      });
    }
  }
  return problems;
}

/** Validate an untrusted theme record (hub API / localStorage), per-token. */
export function sanitizeTheme(input: unknown, fallback: JhTheme): JhTheme {
  if (!input || typeof input !== 'object') return fallback;
  const raw = input as Record<string, unknown>;
  const rawTokens = (raw.tokens ?? {}) as Record<string, unknown>;
  const tokens = { ...fallback.tokens };
  for (const key of JH_TOKEN_KEYS) {
    if (isHexColor(rawTokens[key])) tokens[key] = (rawTokens[key] as string).toUpperCase();
  }
  const radius = typeof raw.radius === 'number' && Number.isFinite(raw.radius)
    ? Math.min(JH_RADIUS_MAX, Math.max(JH_RADIUS_MIN, Math.round(raw.radius)))
    : fallback.radius;
  const density = (JH_DENSITIES as readonly string[]).includes(raw.density as string)
    ? (raw.density as JhDensity) : fallback.density;
  const font = (JH_FONT_PAIRINGS as readonly string[]).includes(raw.font as string)
    ? (raw.font as JhFontPairing) : fallback.font;
  const name = typeof raw.name === 'string' && raw.name.trim()
    ? raw.name.trim().slice(0, 60) : fallback.name;
  return { name, tokens, radius, density, font };
}

/**
 * Layer order, last wins (plans#11): site default -> one global Admin
 * public theme -> guest localStorage -> signed-in personal (global, or
 * per-site override). Null layers are skipped.
 */
export function resolveTheme(layers: Array<JhTheme | null | undefined>): JhTheme {
  let out = JH_DEFAULT_THEME;
  for (const layer of layers) {
    if (layer) out = sanitizeTheme(layer, out);
  }
  return out;
}

const DENSITY_SCALE: Record<JhDensity, string> = {
  compact: '0.85', comfortable: '1', roomy: '1.18',
};
const FONT_STACKS: Record<JhFontPairing, { display: string; body: string }> = {
  'serif-sans': { display: "'DM Serif Display', Georgia, serif", body: "'DM Sans', system-ui, sans-serif" },
  'sans-sans': { display: "'DM Sans', system-ui, sans-serif", body: "'DM Sans', system-ui, sans-serif" },
  'serif-serif': { display: "'DM Serif Display', Georgia, serif", body: "Georgia, 'Times New Roman', serif" },
};

/** CSS custom properties for a theme, ready for a style prop or :root. */
export function themeToCssVars(theme: JhTheme): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const key of JH_TOKEN_KEYS) vars[`--jh-${key}`] = theme.tokens[key];
  vars['--jh-radius'] = `${theme.radius}px`;
  vars['--jh-density'] = DENSITY_SCALE[theme.density];
  vars['--jh-font-display'] = FONT_STACKS[theme.font].display;
  vars['--jh-font-body'] = FONT_STACKS[theme.font].body;
  return vars;
}

/** Token export: paste-ready :root block (Brian's pick becomes the theme). */
export function themeToCssText(theme: JhTheme): string {
  const lines = Object.entries(themeToCssVars(theme))
    .map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `/* ${theme.name} — JobHunter07 theme tokens (plans#11) */\n:root {\n${lines}\n}\n`;
}

/** Token export: the JSON record shape the themes hub stores. */
export function themeToJson(theme: JhTheme): string {
  return JSON.stringify(theme, null, 2);
}
