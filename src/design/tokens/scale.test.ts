import { describe, expect, it } from 'vitest';

import {
  JH_AA_TOKENS,
  JH_APPROVED_DEFAULTS,
  JH_BRAND,
  JH_HEADER,
  JH_BREAKPOINTS,
  JH_CONTRAST,
  JH_DENSITY,
  JH_GRID,
  JH_LEGACY_TOKEN_COLLISIONS,
  JH_RADIUS,
  JH_SPACING,
  JH_TOUCH,
  JH_TYPE,
  breakpointForWidth,
  scaleToCssVars,
} from './scale';

describe('JobHunter07 design scale (DESIGN.md)', () => {
  it('spacing is the one 4-base / 8-rhythm scale, nothing off-scale', () => {
    expect(Object.values(JH_SPACING)).toEqual([4, 8, 12, 16, 24, 32, 48, 64, 80]);
    for (const value of Object.values(JH_SPACING)) expect(value % 4).toBe(0);
  });

  it('type scale is DM Serif Title Case headings + DM Sans body, 12px floor', () => {
    expect(JH_TYPE.display).toMatchObject({ size: 40, lineHeight: 48, family: 'display' });
    expect(JH_TYPE.h1).toMatchObject({ size: 32, lineHeight: 40, family: 'display' });
    expect(JH_TYPE.h2).toMatchObject({ size: 24, lineHeight: 32, family: 'display' });
    expect(JH_TYPE.h3).toMatchObject({ size: 20, lineHeight: 28, family: 'display' });
    expect(JH_TYPE.body).toMatchObject({ size: 16, lineHeight: 24, family: 'body' });
    expect(JH_TYPE.bodySmall).toMatchObject({ size: 14, lineHeight: 20, family: 'body' });
    expect(JH_TYPE.caption.size).toBe(12);
    for (const style of Object.values(JH_TYPE)) expect(style.size).toBeGreaterThanOrEqual(12);
  });

  it('breakpoints and margins follow compact/medium/expanded/large', () => {
    expect(breakpointForWidth(599)).toBe('compact');
    expect(breakpointForWidth(600)).toBe('medium');
    expect(breakpointForWidth(839)).toBe('medium');
    expect(breakpointForWidth(840)).toBe('expanded');
    expect(breakpointForWidth(1199)).toBe('expanded');
    expect(breakpointForWidth(1200)).toBe('large');
    expect(JH_BREAKPOINTS.compact.margin).toBe(16);
    expect(JH_BREAKPOINTS.medium.margin).toBe(24);
    expect(JH_BREAKPOINTS.expanded.margin).toBe(32);
    expect(JH_BREAKPOINTS.large.margin).toBe(32);
  });

  it('touch targets: 48 minimum, 56 primary, 24 icon inside the target', () => {
    expect(JH_TOUCH).toMatchObject({ min: 48, primary: 56, icon: 24 });
  });

  it('grid: manuscript wizard 720, 12 columns, gutter 16-24, 24 only for dashboards', () => {
    expect(JH_GRID.wizardMaxWidth).toBe(720);
    expect(JH_GRID.columns).toBe(12);
    expect(JH_GRID.gutter).toEqual({ min: 16, max: 24 });
    expect(JH_GRID.dashboardColumns).toBe(24);
  });

  it('brand + contrast floors; sage and orange are never a pair', () => {
    expect(JH_BRAND).toEqual({ sage: '#446B54', orange: '#C75109' });
    expect(JH_CONTRAST).toMatchObject({ normalText: 4.5, largeTextAndUi: 3 });
    expect(JH_CONTRAST.sageOnOrange).toBeLessThan(3);
  });

  it('radius and density stay on-scale; compact density is Admin-only', () => {
    expect(JH_RADIUS).toMatchObject({ control: 12, card: 16, pill: 999 });
    expect(JH_DENSITY.comfortable.cardPadding).toBe(24);
    expect(JH_DENSITY.compact.adminOnly).toBe(true);
    expect(JH_DENSITY.compact.minTarget).toBe(48);
  });

  it('CSS vars expose --jh-space-*, --jh-text-* and touch tokens', () => {
    const vars = scaleToCssVars();
    expect(vars['--jh-space-1']).toBe('4px');
    expect(vars['--jh-space-4']).toBe('16px');
    expect(vars['--jh-space-20']).toBe('80px');
    expect(vars['--jh-text-body-size']).toBe('16px');
    expect(vars['--jh-text-body-line-height']).toBe('24px');
    expect(vars['--jh-target-min']).toBe('48px');
    expect(vars['--jh-target-primary']).toBe('56px');
    expect(vars['--jh-radius-control']).toBe('12px');
  });

  it('Brian approved defaults (land it all, 2026-12-23) are locked', () => {
    expect(JH_APPROVED_DEFAULTS).toMatchObject({
      buttonRadius: 12,
      cardRadius: 16,
      kickerFont: 'body',
      kickerSize: 12,
      monoKickers: false,
      iconFamily: 'Material Symbols Rounded',
      themesH1Casing: 'Title Case',
    });
    expect(JH_APPROVED_DEFAULTS.buttonRadius).toBe(JH_RADIUS.control);
    expect(JH_APPROVED_DEFAULTS.cardRadius).toBe(JH_RADIUS.card);
  });

  it('AA tokens: gold ink and slate pairs clear 4.5, white-on-gold-fill never used', () => {
    expect(JH_AA_TOKENS.goldInk).toBe('#7A5C00');
    expect(JH_AA_TOKENS.goldInkOnCream).toBeGreaterThanOrEqual(4.5);
    expect(JH_AA_TOKENS.darkOnGoldFill).toBeGreaterThanOrEqual(4.5);
    expect(JH_AA_TOKENS.slateOnDark).toBeGreaterThanOrEqual(4.5);
    expect(JH_AA_TOKENS.slateOnLight).toBeGreaterThanOrEqual(4.5);
    const vars = scaleToCssVars();
    expect(vars['--jh-gold-ink']).toBe('#7A5C00');
    expect(vars['--jh-font-kicker']).toContain('DM Sans');
    expect(vars['--jh-radius-card']).toBe('16px');
  });

  it('header/logo standard: dark-square compass, subline at the 12px floor', () => {
    expect(JH_HEADER).toMatchObject({ markSize: 40, markRadius: 12, sublineSize: 12 });
    expect(JH_HEADER.navTargetMin).toBe(48);
    expect(JH_HEADER.footerPaddingY).toBe(32);
  });

  it('documents the legacy --jh-border / --jh-secondary collision', () => {
    const names = JH_LEGACY_TOKEN_COLLISIONS.map((c) => c.name);
    expect(names).toContain('--jh-border');
    expect(names).toContain('--jh-secondary');
    for (const collision of JH_LEGACY_TOKEN_COLLISIONS) {
      expect(collision.resolution.length).toBeGreaterThan(0);
    }
  });
});
