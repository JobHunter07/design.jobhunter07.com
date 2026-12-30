import { describe, expect, it } from 'vitest';

import {
  JH_EASING,
  JH_MOTION_BUDGET,
  JH_MOTION_DURATION,
  JH_MOTION_LIBRARIES,
  JH_REDUCED_MOTION,
  JH_SPRING,
  motionDuration,
  motionToCssVars,
} from './motion';

describe('JobHunter07 motion tokens (DESIGN.md §3.7)', () => {
  it('durations are exactly instant/fast/base/slow = 0/120/200/320', () => {
    expect(JH_MOTION_DURATION).toEqual({ instant: 0, fast: 120, base: 200, slow: 320 });
  });

  it('named easings carry matching css + bezier points, x in [0,1]', () => {
    expect(Object.keys(JH_EASING)).toEqual([
      'trail-out',
      'trail-in',
      'gate-in',
      'spring-soft',
      'spring-snappy',
      'linear',
    ]);
    for (const easing of Object.values(JH_EASING)) {
      const [x1, , x2] = easing.points;
      expect(x1).toBeGreaterThanOrEqual(0);
      expect(x1).toBeLessThanOrEqual(1);
      expect(x2).toBeGreaterThanOrEqual(0);
      expect(x2).toBeLessThanOrEqual(1);
      if (easing.css !== 'linear') {
        expect(easing.css).toBe(`cubic-bezier(${easing.points.join(', ')})`);
      }
      expect(easing.use.length).toBeGreaterThan(0);
    }
    // Springs overshoot (y > 1); entrances/exits never do.
    expect(JH_EASING['spring-soft'].points[1]).toBeGreaterThan(1);
    expect(JH_EASING['trail-out'].points[1]).toBeLessThanOrEqual(1);
  });

  it('reduced motion is ALWAYS instant, for every duration token', () => {
    expect(JH_REDUCED_MOTION).toMatchObject({
      mediaQuery: '(prefers-reduced-motion: reduce)',
      duration: 0,
      rule: 'always-instant',
    });
    for (const key of Object.keys(JH_MOTION_DURATION) as Array<
      keyof typeof JH_MOTION_DURATION
    >) {
      expect(motionDuration(key, true)).toBe(0);
      expect(motionDuration(key, false)).toBe(JH_MOTION_DURATION[key]);
    }
  });

  it('budget: transform/opacity only, one motion, no CLS, 48px, no new design deps', () => {
    expect(JH_MOTION_BUDGET.properties).toEqual(['transform', 'opacity']);
    expect(JH_MOTION_BUDGET.maxConcurrent).toBe(1);
    expect(JH_MOTION_BUDGET.primaryActionMoves).toBe(false);
    expect(JH_MOTION_BUDGET.maxCls).toBe(0);
    expect(JH_MOTION_BUDGET.minTarget).toBe(48);
    expect(JH_MOTION_BUDGET.designRepoNewDeps).toBe(0);
    expect(JH_SPRING.soft).toEqual({ stiffness: 170, damping: 26, mass: 1 });
    expect(JH_SPRING.snappy).toEqual({ stiffness: 300, damping: 30, mass: 1 });
  });

  it('all nine named libraries have a verdict; heavy/distracting/unknown do not adopt', () => {
    expect(JH_MOTION_LIBRARIES.map((l) => l.name)).toEqual([
      'NumberFlow',
      'Motion',
      'bezier-easing',
      'affectUI',
      'Magic UI',
      'React Bits',
      'Animate UI',
      'dnd-kit',
      'Liquid Glass React',
    ]);
    expect(JH_MOTION_LIBRARIES.map((l) => l.repo)).toEqual([
      'barvian/number-flow',
      'motiondivision/motion',
      'gre/bezier-easing',
      'flohoeller/affectui',
      'magicuidesign/magicui',
      'DavidHDev/react-bits',
      'imskyleen/animate-ui',
      'clauderic/dnd-kit',
      'rdev/liquid-glass-react',
    ]);
    const byName = Object.fromEntries(JH_MOTION_LIBRARIES.map((l) => [l.name, l.verdict]));
    expect(byName['NumberFlow']).toBe('adopt-pattern');
    expect(byName['Motion']).toBe('adopt-pattern');
    expect(byName['bezier-easing']).toBe('adopt-pattern');
    expect(byName['affectUI']).toBe('defer-design-only');
    expect(byName['Magic UI']).toBe('defer-design-only');
    expect(byName['React Bits']).toBe('defer-design-only');
    expect(byName['Animate UI']).toBe('defer-design-only');
    expect(byName['dnd-kit']).toBe('defer');
    expect(byName['Liquid Glass React']).toBe('reject');
    for (const lib of JH_MOTION_LIBRARIES) {
      expect(lib.pattern.length).toBeGreaterThan(0);
      expect(lib.license.length).toBeGreaterThan(0);
    }
  });

  it('CSS vars expose --jh-motion-duration-* and --jh-ease-*', () => {
    const vars = motionToCssVars();
    expect(vars['--jh-motion-duration-fast']).toBe('120ms');
    expect(vars['--jh-motion-duration-base']).toBe('200ms');
    expect(vars['--jh-motion-duration-slow']).toBe('320ms');
    expect(vars['--jh-motion-duration-instant']).toBe('0ms');
    expect(vars['--jh-ease-trail-out']).toBe('cubic-bezier(0.22, 1, 0.36, 1)');
    expect(vars['--jh-ease-gate-in']).toBe('cubic-bezier(0.16, 1, 0.3, 1)');
  });
});
