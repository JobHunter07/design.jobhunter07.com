// Canonical JobHunter07 design tokens — source of truth for every site.
// Audited against live CSS 2026-12-20 (QA #23): root/hunt/bounty/blog/admin.
// Sage + burnt-orange fire; no default blue/purple anywhere.
export const tokens = {
  deepSage: '#1E3A2C',
  sage: '#446B54',
  sageDark: '#2C4A3B',
  sageTint: '#DCE7D8',
  burntOrange: '#E86A2C',
  clay: '#B96A32', // hunt/bounty button orange (accentDark)
  gold: '#E9B44C',
  cream: '#F7F1E3',
  paper: '#FDFBF6',
  ink: '#22301F',
  muted: '#5C645B',
  border: '#E7E2D4',
  white: '#FFFFFF',
} as const;

export const theme = {
  light: {
    palette: {
      bg: '#F3F1EA',
      surface: '#FFFFFF',
      text: '#22301F',
      mutedText: '#5C645B',
      primary: '#446B54',
      primaryHover: '#2C4A3B',
      secondary: '#E86A2C',
      secondaryHover: '#B96A32',
      border: '#E7E2D4',
      focus: '#E9B44C',
    },
  },
  dark: {
    palette: {
      bg: '#14231A',
      surface: '#1E3A2C',
      text: '#F7F1E3',
      mutedText: '#B9CDBB',
      primary: '#7FA88C',
      primaryHover: '#9DBFA8',
      secondary: '#E86A2C',
      secondaryHover: '#FF8A4C',
      border: '#33473A',
      focus: '#E9B44C',
    },
  },
} as const;

export type ThemeMode = keyof typeof theme;
export type ThemePalette = (typeof theme)[ThemeMode]['palette'];
