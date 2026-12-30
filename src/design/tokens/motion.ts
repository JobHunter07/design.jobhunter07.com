/**
 * JobHunter07 motion tokens — machine-readable half of DESIGN.md §3.7.
 * Brian, 2026-12-29: nine UI animation libraries reviewed for design.
 * Patterns are adopted here as tokens + CSS/JS demos; NO new runtime
 * dependency is added to this repo. Site crews adopt a library only
 * where the table below says so, and only behind these tokens.
 *
 * Non-negotiables: motion explains change, never decorates a wizard
 * step (ADD-first, one thing per screen); reduced motion is ALWAYS
 * instant; 48px targets never move while aimed at; transform/opacity
 * only (no layout animation, no CLS); iPad is the perf reference.
 */

export const JH_MOTION_DURATION = {
  /** Reduced motion, and state that must simply be true. */
  instant: 0,
  /** Press feedback, toggle thumb, copy-button confirmation. */
  fast: 120,
  /** Default: entrances, card/layout settle, progress fill. */
  base: 200,
  /** Rolling digits, spring settle, one deliberate reveal. Ceiling. */
  slow: 320,
} as const;
export type JhMotionDurationKey = keyof typeof JH_MOTION_DURATION;

export interface JhEasing {
  /** CSS timing function. x1/x2 stay in [0,1]; y may overshoot (spring). */
  css: string;
  points: readonly [number, number, number, number];
  use: string;
}

/**
 * Named easing tokens (bezier-easing pattern: a curve is data, shared
 * by CSS cubic-bezier() and JS easing functions — same four numbers).
 * No component invents its own curve; off-token curves are defects,
 * same rule as off-scale spacing (DESIGN.md §0.8).
 */
export const JH_EASING = {
  'trail-out': {
    css: 'cubic-bezier(0.22, 1, 0.36, 1)',
    points: [0.22, 1, 0.36, 1],
    use: 'Default entrance / settle. Fast start, gentle landing.',
  },
  'trail-in': {
    css: 'cubic-bezier(0.64, 0, 0.78, 0)',
    points: [0.64, 0, 0.78, 0],
    use: 'Exit only. Leaves quickly, never blocks the next thing.',
  },
  'gate-in': {
    css: 'cubic-bezier(0.16, 1, 0.3, 1)',
    points: [0.16, 1, 0.3, 1],
    use: 'Hard-gate / match-card reveal. One deliberate arrival, slow duration.',
  },
  'spring-soft': {
    css: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    points: [0.34, 1.56, 0.64, 1],
    use: 'CSS approximation of the soft spring for small confirmations (toggle, copy check).',
  },
  'spring-snappy': {
    css: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
    points: [0.34, 1.3, 0.64, 1],
    use: 'CSS approximation of the snappy spring for press/selected feedback.',
  },
  linear: {
    css: 'linear',
    points: [0, 0, 1, 1],
    use: 'Progress fill and loading only. Never for entrances.',
  },
} as const satisfies Record<string, JhEasing>;
export type JhEasingKey = keyof typeof JH_EASING;

/** Real springs (Motion pattern) where a JS spring is adopted on a site. */
export const JH_SPRING = {
  soft: { stiffness: 170, damping: 26, mass: 1 },
  snappy: { stiffness: 300, damping: 30, mass: 1 },
} as const;

/**
 * Reduced motion is ALWAYS instant — not shorter, not opacity-only
 * fades that still take time: duration 0, final state immediately.
 * Applies to the OS setting and any in-app toggle alike.
 */
export const JH_REDUCED_MOTION = {
  mediaQuery: '(prefers-reduced-motion: reduce)',
  duration: 0,
  rule: 'always-instant',
} as const;

export function motionDuration(
  key: JhMotionDurationKey,
  prefersReducedMotion: boolean,
): number {
  return prefersReducedMotion ? JH_REDUCED_MOTION.duration : JH_MOTION_DURATION[key];
}

/** iPad performance + layout budget every site animation must meet. */
export const JH_MOTION_BUDGET = {
  /** Animate transform and opacity only; width/height/top/left are banned. */
  properties: ['transform', 'opacity'],
  /** One moving thing per screen (ADD rule); never two competing motions. */
  maxConcurrent: 1,
  /** Nothing moves the primary action while the user is aiming at it. */
  primaryActionMoves: false,
  /** Reserve final space up front (tabular numerals); zero layout shift. */
  maxCls: 0,
  /** Touch floor during and after motion (DESIGN.md §3.5). */
  minTarget: 48,
  /** No new animation dependency in design; sites lazy-load adopted libs. */
  designRepoNewDeps: 0,
} as const;

export type JhLibraryVerdict = 'adopt-pattern' | 'defer-design-only' | 'defer' | 'reject';

export interface JhMotionLibrary {
  name: string;
  /** Verified upstream repo (research 2026-12-29). */
  repo: string;
  verdict: JhLibraryVerdict;
  /** What JobHunter07 takes (or refuses), in one line. */
  pattern: string;
  /** Quick web check 2026-12-29; sizes re-verified by research crew. */
  license: string;
}

/**
 * The nine libraries Brian named 2026-12-29. Adopt the PATTERN into
 * tokens/demos first; a site installs the package only when its own
 * change proves the need, bundle cost, and reduced-motion behaviour.
 * Source list: https://x.com/maxinspo/status/2137854867913818434
 * Research: workspace jobhunter07/motion-dec29/research.md (2026-12-29).
 * Commons-Clause code (React Bits, Animate UI) never enters template
 * packs or anything sold as a kit.
 */
export const JH_MOTION_LIBRARIES: readonly JhMotionLibrary[] = [
  {
    name: 'NumberFlow',
    repo: 'barvian/number-flow',
    verdict: 'adopt-pattern',
    pattern: 'Rolling digits for Fit Score / counts / prices, on value change only; tabular, space reserved, instant under reduced motion (respectMotionPreference default).',
    license: 'MIT; ~6-9 kB gzip (research 2026-12-29)',
  },
  {
    name: 'Motion',
    repo: 'motiondivision/motion',
    verdict: 'adopt-pattern',
    pattern: 'Core engine where JS motion is needed: springs (JH_SPRING) + layout settle, LazyMotion, MotionConfig reducedMotion="user". CSS tokens remain the default.',
    license: 'MIT core, Motion+ paid skipped; ~34 kB full / ~4.6 kB LazyMotion start (research 2026-12-29)',
  },
  {
    name: 'bezier-easing',
    repo: 'gre/bezier-easing',
    verdict: 'adopt-pattern',
    pattern: 'Adopt the curves as tokens (JH_EASING points feed CSS and JS identically); package only where JS interpolates itself.',
    license: 'MIT; ~1-2 kB est. (research 2026-12-29)',
  },
  {
    name: 'affectUI',
    repo: 'flohoeller/affectui',
    verdict: 'defer-design-only',
    pattern: 'Agent-UI patterns may be trialled in Design (React 19) only; React 19 required blocks Hunt 18, Pro tier skipped. Reimplement patterns, do not port wholesale.',
    license: 'MIT free items, Pro paid skipped; per-file, no bundle (research 2026-12-29)',
  },
  {
    name: 'Magic UI',
    repo: 'magicuidesign/magicui',
    verdict: 'defer-design-only',
    pattern: 'Copy/progress micro-interaction patterns demoed in Design only; Tailwind+Motion beside MUI and weak reduced-motion coverage block site adoption.',
    license: 'MIT free, Pro paid skipped; per-component + Motion (research 2026-12-29)',
  },
  {
    name: 'React Bits',
    repo: 'DavidHDev/react-bits',
    verdict: 'defer-design-only',
    pattern: 'Prioritized Design-only trial (Brian 2026-12-29): hero reveal, subtle background, spotlight/tilt demoed in Foundations/Motion; no distracting text, looping, cursor, or WebGL backgrounds on seeker surfaces. Never in template packs or anything sold as a kit.',
    license: 'MIT + Commons Clause — never template packs / kit redistribution (research 2026-12-29)',
  },
  {
    name: 'Animate UI',
    repo: 'imskyleen/animate-ui',
    verdict: 'defer-design-only',
    pattern: 'Toggle + loading patterns demoed in Design only, reimplemented; Tailwind + second primitive family duplicates MUI. Never in template packs.',
    license: 'MIT + Commons Clause — never template packs / kit redistribution (research 2026-12-29)',
  },
  {
    name: 'dnd-kit',
    repo: 'clauderic/dnd-kit',
    verdict: 'defer',
    pattern: 'Defer: no reorder feature exists. Adopt only for real drag (reorder) with keyboard alternative + up/down buttons + 48px handles; never decorative drag.',
    license: 'MIT; legacy core ~13.9 kB gzip, new line pre-1.0 (research 2026-12-29)',
  },
  {
    name: 'Liquid Glass React',
    repo: 'rdev/liquid-glass-react',
    verdict: 'reject',
    pattern: 'Rejected for production: ~33 kB, React 19 peer, Safari/iPad displacement invisible, stale since Jun 2025, contrast risk. Plain backdrop-filter blur + sage tint if glass is ever wanted.',
    license: 'MIT; ~33 kB gzip (research 2026-12-29)',
  },
] as const;

/** CSS custom properties for :root / a style prop. */
export function motionToCssVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(JH_MOTION_DURATION)) {
    vars[`--jh-motion-duration-${key}`] = `${value}ms`;
  }
  for (const [key, easing] of Object.entries(JH_EASING)) {
    vars[`--jh-ease-${key}`] = easing.css;
  }
  return vars;
}
