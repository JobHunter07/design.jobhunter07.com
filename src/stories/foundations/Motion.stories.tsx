import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import {
  JH_EASING,
  JH_MOTION_BUDGET,
  JH_MOTION_DURATION,
  JH_MOTION_LIBRARIES,
  JH_REDUCED_MOTION,
  motionDuration,
  type JhEasingKey,
} from '../../design/tokens/motion';
import { JH_BRAND, JH_FONT_STACKS, JH_RADIUS, JH_SPACING, JH_TOUCH, JH_TYPE } from '../../design/tokens/scale';
import { theme } from '../../design/tokens/theme';

/**
 * Foundations / Motion — interactive half of DESIGN.md §3.7.
 * Demos are CSS/JS only: no animation library is installed in Design.
 * Patterns: NumberFlow rolling digits, Motion springs/layout, Magic UI
 * copy/progress, Animate UI toggle/loading, bezier-easing tokens.
 * Reduced motion (OS setting or the demo toggle) is ALWAYS instant.
 */

const SAGE = JH_BRAND.sage;
const ORANGE = JH_BRAND.orange;

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(JH_REDUCED_MOTION.mediaQuery);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(JH_REDUCED_MOTION.mediaQuery).matches,
    () => false,
  );
}

/** Cubic bezier sample (bezier-easing pattern: curve as data). */
function bezierY(points: readonly [number, number, number, number], x: number): number {
  const [x1, y1, x2, y2] = points;
  let t = x;
  for (let i = 0; i < 8; i += 1) {
    const cx = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t ** 2 * x2 + t ** 3;
    const dx = 3 * (1 - t) ** 2 * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t ** 2 * (1 - x2);
    if (Math.abs(dx) < 1e-6) break;
    t -= (cx - x) / dx;
  }
  return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t ** 2 * y2 + t ** 3;
}

const RollingDigit: React.FC<{ digit: number; reduced: boolean }> = ({ digit, reduced }) => (
  <span
    aria-hidden="true"
    style={{
      display: 'inline-block',
      height: '1em',
      overflow: 'hidden',
      fontVariantNumeric: 'tabular-nums',
      verticalAlign: 'bottom',
    }}
  >
    <span
      style={{
        display: 'block',
        transform: `translateY(-${digit}em)`,
        transition: `transform ${motionDuration('slow', reduced)}ms ${JH_EASING['trail-out'].css}`,
      }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
        <span key={d} style={{ display: 'block', height: '1em', lineHeight: 1 }}>
          {d}
        </span>
      ))}
    </span>
  </span>
);

const MotionPage: React.FC = () => {
  const osReduced = usePrefersReducedMotion();
  const [forceReduced, setForceReduced] = useState(false);
  const reduced = osReduced || forceReduced;

  const [score, setScore] = useState(72);
  const [cardIn, setCardIn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(35);
  const [toggleOn, setToggleOn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [easingKey, setEasingKey] = useState<JhEasingKey>('trail-out');
  const [dotAtEnd, setDotAtEnd] = useState(false);
  const [heroKey, setHeroKey] = useState(0);
  const [heroIn, setHeroIn] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0, px: 50, py: 50 });
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const palette = theme.light.palette;
  const section: React.CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: JH_RADIUS.card,
    padding: JH_SPACING[6],
    marginBottom: JH_SPACING[6],
  };
  const h2: React.CSSProperties = {
    fontFamily: JH_FONT_STACKS.display,
    fontSize: JH_TYPE.h2.size,
    lineHeight: `${JH_TYPE.h2.lineHeight}px`,
    margin: `0 0 ${JH_SPACING[3]}px`,
  };
  const body: React.CSSProperties = {
    fontFamily: JH_FONT_STACKS.body,
    fontSize: JH_TYPE.body.size,
    lineHeight: `${JH_TYPE.body.lineHeight}px`,
  };
  const small: React.CSSProperties = {
    ...body,
    fontSize: JH_TYPE.bodySmall.size,
    lineHeight: `${JH_TYPE.bodySmall.lineHeight}px`,
    color: palette.mutedText,
  };
  const btn = (primary = false): React.CSSProperties => ({
    ...body,
    minHeight: primary ? JH_TOUCH.primary : JH_TOUCH.min,
    padding: `${JH_SPACING[3]}px ${JH_SPACING[4]}px`,
    backgroundColor: primary ? ORANGE : 'transparent',
    color: primary ? '#FFFFFF' : SAGE,
    border: primary ? 'none' : `2px solid ${SAGE}`,
    borderRadius: JH_RADIUS.control,
    fontWeight: 600,
    cursor: 'pointer',
  });
  const trans = (key: 'fast' | 'base' | 'slow', ease: JhEasingKey = 'trail-out') =>
    `transform ${motionDuration(key, reduced)}ms ${JH_EASING[ease].css}, opacity ${motionDuration(key, reduced)}ms ${JH_EASING[ease].css}`;

  const curvePoints = Array.from({ length: 41 }, (_, i) => {
    const x = i / 40;
    const y = bezierY(JH_EASING[easingKey].points, x);
    return `${(x * 240).toFixed(1)},${(150 - y * 130).toFixed(1)}`;
  }).join(' ');

  return (
    <div
      style={{
        ...body,
        padding: JH_SPACING[8],
        backgroundColor: palette.bg,
        color: palette.text,
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <style>{`@keyframes jh-motion-spin { to { transform: rotate(360deg); } }
@media ${JH_REDUCED_MOTION.mediaQuery} { .jh-motion-spinner { animation: none !important; } }`}</style>
      <h1
        style={{
          fontFamily: JH_FONT_STACKS.display,
          fontSize: JH_TYPE.h1.size,
          lineHeight: `${JH_TYPE.h1.lineHeight}px`,
          margin: `0 0 ${JH_SPACING[3]}px`,
        }}
      >
        Motion
      </h1>
      <p style={{ ...body, margin: `0 0 ${JH_SPACING[6]}px`, maxWidth: 720 }}>
        Motion explains change; it never decorates a wizard step. One moving thing per screen,
        transform and opacity only, no layout shift, 48px targets that never move while aimed at.
        Full spec: DESIGN.md §3.7. Tokens: src/design/tokens/motion.ts.
      </p>

      <section style={section} aria-label="Reduced motion">
        <h2 style={h2}>Reduced Motion — Always Instant</h2>
        <p style={body}>
          OS setting right now: <strong>{osReduced ? 'reduce' : 'no preference'}</strong>. With
          reduced motion every demo below lands on its final state immediately — duration 0, not
          shorter, not a fade.
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={forceReduced}
          style={btn()}
          onClick={() => setForceReduced((v) => !v)}
        >
          Force Reduced Motion In Demos: {forceReduced ? 'On' : 'Off'}
        </button>
        <p style={small}>
          Media query {JH_REDUCED_MOTION.mediaQuery}; rule {JH_REDUCED_MOTION.rule}. Durations:{' '}
          {Object.entries(JH_MOTION_DURATION)
            .map(([k, v]) => `${k} ${v}ms`)
            .join(' · ')}
          .
        </p>
      </section>

      <section style={section} aria-label="Rolling number">
        <h2 style={h2}>Rolling Number — Fit Score</h2>
        <div
          role="img"
          aria-label={`Fit Score ${score} out of 100`}
          style={{
            fontFamily: JH_FONT_STACKS.display,
            fontSize: 64,
            lineHeight: 1,
            color: SAGE,
            minHeight: 64,
          }}
        >
          <RollingDigit digit={Math.floor(score / 10)} reduced={reduced} />
          <RollingDigit digit={score % 10} reduced={reduced} />
          <span style={{ fontSize: JH_TYPE.h3.size, color: palette.mutedText }}> / 100</span>
        </div>
        <div style={{ display: 'flex', gap: JH_SPACING[3], flexWrap: 'wrap', marginTop: JH_SPACING[4] }}>
          <button type="button" style={btn(true)} onClick={() => setScore(87)}>
            Show Match Score 87
          </button>
          <button type="button" style={btn()} onClick={() => setScore(72)}>
            Back To 72
          </button>
        </div>
        <p style={small}>
          NumberFlow pattern, rebuilt in CSS: digits roll in reserved tabular space (no CLS),
          animate on value change only, never a count-up loop on page load.
        </p>
      </section>

      <section style={section} aria-label="Spring card">
        <h2 style={h2}>Spring Card — Match Reveal</h2>
        <div style={{ minHeight: 120 }}>
          <div
            style={{
              maxWidth: 420,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${palette.border}`,
              borderRadius: JH_RADIUS.card,
              padding: JH_SPACING[4],
              opacity: cardIn ? 1 : 0,
              transform: cardIn ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.98)',
              transition: trans('slow', 'gate-in'),
            }}
          >
            <strong style={{ fontFamily: JH_FONT_STACKS.display, fontSize: JH_TYPE.h3.size }}>
              Senior .NET Developer
            </strong>
            <div style={small}>Skills needed: C#, Azure, SQL. Pay shown up front.</div>
          </div>
        </div>
        <button type="button" style={btn(true)} onClick={() => setCardIn((v) => !v)}>
          {cardIn ? 'Hide Match Card' : 'Reveal Match Card'}
        </button>
        <p style={small}>
          Motion pattern: gate-in easing at slow duration for the one deliberate arrival; a JS
          spring (stiffness 170, damping 26) where a site adopts Motion. The primary action
          itself never moves.
        </p>
      </section>

      <section style={section} aria-label="Copy button and progress">
        <h2 style={h2}>Copy Feedback And Progress</h2>
        <div style={{ display: 'flex', gap: JH_SPACING[3], flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            style={btn()}
            onClick={() => {
              void navigator.clipboard?.writeText('https://hunt.jobhunter07.com').catch(() => undefined);
              setCopied(true);
              later(() => setCopied(false), 1600);
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: copied ? 'scale(1.08)' : 'scale(1)',
                transition: trans('fast', 'spring-soft'),
              }}
            >
              {copied ? 'Copied' : 'Copy Hunt Link'}
            </span>
          </button>
          <span role="status" style={small}>
            {copied ? 'Link copied to clipboard.' : 'Feedback is text + shape, never color alone.'}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Wizard progress"
          style={{
            height: 12,
            borderRadius: JH_RADIUS.pill,
            backgroundColor: palette.border,
            overflow: 'hidden',
            marginTop: JH_SPACING[6],
          }}
        >
          <div
            style={{
              height: '100%',
              backgroundColor: SAGE,
              transform: `scaleX(${progress / 100})`,
              transformOrigin: 'left',
              transition: `transform ${motionDuration('base', reduced)}ms ${JH_EASING.linear.css}`,
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: JH_SPACING[3], marginTop: JH_SPACING[4], flexWrap: 'wrap' }}>
          <button type="button" style={btn()} onClick={() => setProgress((p) => Math.max(0, p - 25))}>
            Previous Step
          </button>
          <button type="button" style={btn(true)} onClick={() => setProgress((p) => Math.min(100, p + 25))}>
            Next Step · {progress}%
          </button>
        </div>
        <p style={small}>
          Magic UI patterns (Design-only trial): copy confirmation and progress fill, rebuilt on
          tokens. Progress is orientation, never a second task; fill uses scaleX, not width.
        </p>
      </section>

      <section style={section} aria-label="Toggle and loading">
        <h2 style={h2}>Toggle And Loading Button</h2>
        <div style={{ display: 'flex', gap: JH_SPACING[6], flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            role="switch"
            aria-checked={toggleOn}
            aria-label="Available for work"
            onClick={() => setToggleOn((v) => !v)}
            style={{
              minHeight: JH_TOUCH.min,
              minWidth: 96,
              display: 'inline-flex',
              alignItems: 'center',
              gap: JH_SPACING[2],
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              ...body,
              fontWeight: 600,
              color: palette.text,
            }}
          >
            <span
              style={{
                width: 56,
                height: 32,
                borderRadius: JH_RADIUS.pill,
                backgroundColor: toggleOn ? SAGE : palette.border,
                display: 'inline-flex',
                alignItems: 'center',
                padding: 4,
                boxSizing: 'border-box',
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  transform: toggleOn ? 'translateX(24px)' : 'translateX(0)',
                  transition: trans('fast', 'spring-soft'),
                }}
              />
            </span>
            Available: {toggleOn ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            style={{ ...btn(true), opacity: loading ? 0.85 : 1 }}
            aria-busy={loading}
            disabled={loading}
            onClick={() => {
              setLoading(true);
              later(() => setLoading(false), 1400);
            }}
          >
            {loading ? (
              <>
                <span
                  className="jh-motion-spinner"
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    width: 16,
                    height: 16,
                    marginRight: JH_SPACING[2],
                    borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#FFFFFF',
                    animation: reduced ? 'none' : 'jh-motion-spin 700ms linear infinite',
                    verticalAlign: '-3px',
                  }}
                />
                Saving…
              </>
            ) : (
              'Save Work Profile'
            )}
          </button>
        </div>
        <p style={small}>
          Animate UI patterns (Design-only trial): 48px toggle target with spring-soft thumb;
          loading keeps the same size and label position (no CLS), spinner stops under reduced
          motion, aria-busy announces state.
        </p>
      </section>

      <section style={section} aria-label="Easing curves">
        <h2 style={h2}>Easing Curves — One Token Set</h2>
        <div style={{ display: 'flex', gap: JH_SPACING[2], flexWrap: 'wrap', marginBottom: JH_SPACING[4] }}>
          {(Object.keys(JH_EASING) as JhEasingKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={easingKey === key}
              onClick={() => setEasingKey(key)}
              style={{
                ...btn(),
                backgroundColor: easingKey === key ? SAGE : 'transparent',
                color: easingKey === key ? '#FFFFFF' : SAGE,
              }}
            >
              {key}
            </button>
          ))}
        </div>
        <svg width="260" height="170" viewBox="0 0 260 170" role="img" aria-label={`${easingKey} easing curve`}>
          <rect x="10" y="10" width="240" height="130" fill="none" stroke={palette.border} />
          <polyline
            points={curvePoints}
            transform="translate(10,10)"
            fill="none"
            stroke={SAGE}
            strokeWidth="3"
          />
        </svg>
        <p style={body}>
          <strong>{easingKey}</strong> · {JH_EASING[easingKey].css}
        </p>
        <p style={small}>{JH_EASING[easingKey].use}</p>
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            height: 24,
            maxWidth: 480,
            borderBottom: `2px solid ${palette.border}`,
            marginBottom: JH_SPACING[4],
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 0,
              bottom: 2,
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: ORANGE,
              transform: dotAtEnd ? 'translateX(440px)' : 'translateX(0)',
              transition: `transform ${motionDuration('slow', reduced)}ms ${JH_EASING[easingKey].css}`,
            }}
          />
        </div>
        <button type="button" style={btn()} onClick={() => setDotAtEnd((v) => !v)}>
          Run {easingKey}
        </button>
        <p style={small}>
          bezier-easing pattern: the same four numbers drive CSS cubic-bezier() and any JS easing.
          Off-token curves are defects, like off-scale spacing.
        </p>
      </section>


      <section style={section} aria-label="React Bits trial">
        <h2 style={h2}>React Bits Trial — Tasteful, Sage, Static When Reduced</h2>
        <p style={body}>
          Brian, 2026-12-29: React Bits is the prioritized Design-only trial. These three are
          CSS-variant style reimplementations (no copied source, no new dependency): hero headline
          reveal, subtle background, spotlight/tilt card. MIT + Commons Clause — usable in our own
          product, never in template packs or anything sold as a kit. Registry for a future MCP
          crew: shadcn <code>@react-bits</code> at <code>https://reactbits.dev/r/{'{name}'}.json</code>{' '}
          (reactbits.dev/get-started/mcp); no components.json added here.
        </p>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: JH_RADIUS.card,
            border: `1px solid ${palette.border}`,
            padding: JH_SPACING[8],
            marginBottom: JH_SPACING[4],
            backgroundColor: '#FFFFFF',
            backgroundImage:
              'radial-gradient(circle at 85% 15%, rgba(68,107,84,0.16), transparent 45%), radial-gradient(circle, rgba(68,107,84,0.18) 1.5px, transparent 1.5px)',
            backgroundSize: '100% 100%, 24px 24px',
          }}
        >
          <div style={{ ...small, fontWeight: 600, letterSpacing: 1 }}>SUBTLE BACKGROUND · STATIC DOTS, NO LOOP</div>
          <div
            key={heroKey}
            aria-label="One Match. No Spam. Pay Shown Up Front."
            style={{
              fontFamily: JH_FONT_STACKS.display,
              fontSize: JH_TYPE.display.size,
              lineHeight: `${JH_TYPE.display.lineHeight}px`,
              marginTop: JH_SPACING[3],
            }}
          >
            {['One', 'Match.', 'No', 'Spam.'].map((word, i) => (
              <span key={word} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: 12 }}>
                <span
                  style={{
                    display: 'inline-block',
                    transform: heroIn || reduced ? 'translateY(0)' : 'translateY(110%)',
                    opacity: heroIn || reduced ? 1 : 0,
                    transition: `transform ${motionDuration('slow', reduced)}ms ${JH_EASING['gate-in'].css} ${reduced ? 0 : i * 60}ms, opacity ${motionDuration('slow', reduced)}ms ${JH_EASING['gate-in'].css} ${reduced ? 0 : i * 60}ms`,
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
          <p style={{ ...body, maxWidth: 560 }}>
            Hero headline reveal: words rise once on arrival, then stop. No typewriter, no loop,
            no shimmer. Reduced motion shows the headline immediately.
          </p>
          <button
            type="button"
            style={btn()}
            onClick={() => {
              setHeroIn(false);
              later(() => {
                setHeroKey((k) => k + 1);
                setHeroIn(true);
              }, reduced ? 0 : 60);
            }}
          >
            Replay Headline Reveal
          </button>
        </div>

        <div
          onPointerMove={(e) => {
            if (reduced) return;
            const r = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * 100;
            const py = ((e.clientY - r.top) / r.height) * 100;
            setTilt({ x: (py - 50) / -8, y: (px - 50) / 8, px, py });
          }}
          onPointerLeave={() => setTilt({ x: 0, y: 0, px: 50, py: 50 })}
          style={{
            maxWidth: 420,
            minHeight: 140,
            borderRadius: JH_RADIUS.card,
            border: `1px solid ${palette.border}`,
            padding: JH_SPACING[6],
            backgroundColor: '#FFFFFF',
            backgroundImage: reduced
              ? 'none'
              : `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(199,81,9,0.12), transparent 55%)`,
            transform: reduced ? 'none' : `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: `transform ${motionDuration('fast', reduced)}ms ${JH_EASING['trail-out'].css}`,
          }}
        >
          <strong style={{ fontFamily: JH_FONT_STACKS.display, fontSize: JH_TYPE.h3.size }}>
            Spotlight Card — Senior .NET Developer
          </strong>
          <div style={small}>
            Gentle tilt + orange spotlight follows the pointer on desktop; on iPad touch and under
            reduced motion the card is simply static. Content and 48px actions never move.
          </div>
        </div>
        <p style={small}>
          Verdict unchanged for sites: defer-design-only until Brian picks a piece and a site
          change proves iPad perf, contrast, and reduced-motion behaviour.
        </p>
      </section>

      <section style={section} aria-label="Library verdicts">
        <h2 style={h2}>Nine Libraries — Adopt, Defer, Reject</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ ...body, borderCollapse: 'collapse', minWidth: 640 }}>
            <thead>
              <tr>
                {['Library', 'Repo', 'Verdict', 'Pattern', 'License / Size'].map((h) => (
                  <th
                    key={h}
                    style={{ textAlign: 'left', padding: JH_SPACING[2], borderBottom: `2px solid ${SAGE}` }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {JH_MOTION_LIBRARIES.map((lib) => (
                <tr key={lib.name}>
                  <td style={{ padding: JH_SPACING[2], fontWeight: 600 }}>{lib.name}</td>
                  <td style={{ padding: JH_SPACING[2] }}>{lib.repo}</td>
                  <td style={{ padding: JH_SPACING[2] }}>{lib.verdict}</td>
                  <td style={{ padding: JH_SPACING[2] }}>{lib.pattern}</td>
                  <td style={{ padding: JH_SPACING[2] }}>{lib.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={small}>
          Budget: {JH_MOTION_BUDGET.properties.join(' + ')} only · max {JH_MOTION_BUDGET.maxConcurrent}{' '}
          concurrent motion · CLS {JH_MOTION_BUDGET.maxCls} · target ≥{JH_MOTION_BUDGET.minTarget}px ·
          iPad Safari is the perf reference. Commons-Clause code never enters template packs.
        </p>
      </section>
    </div>
  );
};

const meta = {
  title: 'Foundations/Motion',
  component: MotionPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MotionPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Motion: Story = {};
