// v2 Blog tokens (Brian, Dec 21 2026). Editorial journal direction from
// blog openspec/changes/blog-redesign-v2/options2.md. Additive only:
// existing theme.ts values are untouched.
export const blogV2 = {
  color: {
    page: '#F5F7F6',
    sage: '#446B54',
    sageDark: '#3B5E49',
    ink: '#17352A',
    card: '#FFFFFF',
    paleSage: '#F5F9F6',
    border: '#C9DCCF',
    cta: '#C75109',
    title: '#18261E',
    meta: '#5B6B62',
    lines: '#E8EFEA',
    code: '#16221C',
    gold: '#D4AF37',
    white: '#FFFFFF',
  },
  radius: { card: 20, pill: 26, panel: 16, input: 12 },
  font: {
    serif: "'DM Serif Display', Georgia, serif",
    sans: "'DM Sans', system-ui, sans-serif",
  },
} as const;

export type BlogV2Tokens = typeof blogV2;
