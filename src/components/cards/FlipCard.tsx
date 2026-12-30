/* FlipCard — adapted from React Bits FlipCard (TS-CSS variant),
   https://reactbits.dev/r/FlipCard-TS-CSS.json, copied 2026-12-29.
   MIT + Commons Clause License Condition v1.0,
   Copyright (c) 2026 David Haz. Full notice: THIRD_PARTY_NOTICES.md.
   Use inside JobHunter07 only — never sell/redistribute the component
   itself, alone, bundled, ported, or in template packs.
   Brian's pasted defaults kept: axis y, flipOnClick, draggable flick
   spring stiffness 170 / damping 20, perspective 1100, aria-pressed,
   Enter/Space, reduced-motion fade.
   JobHunter07 changes: white card radius 16, tilt 12 -> 5, glare
   0.22 -> 0.08, hoverScale 1.03 -> 1.01 (ADD rule, iPad), auto
   width/height (content-sized, no fixed 400px), explicit 48px
   "Flip For Details" toggle on each face, inner buttons/links never
   flip (interactive guard), m.* for LazyMotion strict, inert faces. */
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import {
  animate,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionStyle,
} from 'motion/react';
import './FlipCard.css';

const SLOP = { fine: 4, coarse: 8 };
const TILT_SPRING = { stiffness: 240, damping: 24, mass: 0.6 };
const LIFT_SPRING = { stiffness: 320, damping: 26 };
const FLING = 0.16;
const HISTORY_MS = 90;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const snap = (deg: number) => Math.round(deg / 180) * 180;
const isBack = (deg: number) => Math.abs(Math.round(deg / 180)) % 2 === 1;
/* Buttons, links and fields inside a face act on their own — a tap,
   drag or keypress on them must never flip the card. Only the card
   chrome and the explicit Flip button flip. */
const isInteractive = (e: { target: EventTarget | null }) =>
  Boolean(e.target instanceof Element && e.target.closest('button,a,input,select,textarea,label,[data-no-flip]'));


export interface FlipCardProps {
  front?: ReactNode;
  back?: ReactNode;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  axis?: 'x' | 'y';
  flipOnClick?: boolean;
  draggable?: boolean;
  dragDistance?: number;
  tilt?: boolean;
  tiltMax?: number;
  glare?: boolean;
  glareOpacity?: number;
  hoverScale?: number;
  perspective?: number;
  stiffness?: number;
  damping?: number;
  width?: number;
  height?: number;
  radius?: number;
  background?: string;
  color?: string;
  shadow?: boolean;
  shadowColor?: string;
  shadowOpacity?: number;
  disabled?: boolean;
  ariaLabel?: string;
  flipLabelFront?: string;
  flipLabelBack?: string;
  showFlipButton?: boolean;
  className?: string;
}

interface Grip {
  id: number;
  x: number;
  y: number;
  base: number;
  moved: boolean;
  slop: number;
  hist: { t: number; v: number }[];
}

export default function FlipCard({
  front = null,
  back = null,
  flipped,
  defaultFlipped = false,
  onFlipChange,
  axis = 'y',
  flipOnClick = true,
  draggable = true,
  dragDistance = 0,
  tilt = true,
  tiltMax = 5,
  glare = true,
  glareOpacity = 0.08,
  hoverScale = 1.01,
  perspective = 1100,
  stiffness = 170,
  damping = 20,
  width,
  height,
  radius = 16,
  background = '#ffffff',
  color = '#22301f',
  shadow = true,
  shadowColor = '#1e3a2c',
  shadowOpacity = 0.16,
  disabled = false,
  ariaLabel = 'Flip card',
  flipLabelFront = 'Flip For Details',
  flipLabelBack = 'Flip Back',
  showFlipButton = true,
  className = '',
}: FlipCardProps) {
  const reduce = useReducedMotion();
  const controlled = flipped !== undefined;
  const [inner, setInner] = useState(defaultFlipped);
  const [dragging, setDragging] = useState(false);
  const shown = controlled ? flipped : inner;
  const shownRef = useRef(shown);
  useEffect(() => { shownRef.current = shown; }, [shown]);
  const rootRef = useRef<HTMLDivElement>(null);
  const grip = useRef<Grip | null>(null);
  const spin = useRef<AnimationPlaybackControls | null>(null);
  const target = useRef(shown ? 180 : 0);

  const turn = useMotionValue(shown ? 180 : 0);
  const tiltX = useSpring(0, TILT_SPRING);
  const tiltY = useSpring(0, TILT_SPRING);
  const lift = useSpring(1, LIFT_SPRING);
  const sheen = useSpring(0, LIFT_SPRING);
  const gx = useSpring(50, TILT_SPRING);
  const gy = useSpring(50, TILT_SPRING);

  const sumX = useTransform([turn, tiltX], ([t, x]: number[]) => t + x);
  const sumY = useTransform([turn, tiltY], ([t, y]: number[]) => t + y);
  const turnY = useMotionTemplate`perspective(${perspective}px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${sumY}deg)`;
  const turnX = useMotionTemplate`perspective(${perspective}px) scale(${lift}) rotateY(${tiltY}deg) rotateX(${sumX}deg)`;
  const facing = useTransform(turn, (t) => Math.abs(Math.cos((t * Math.PI) / 180)));
  const spread = useTransform(facing, (f) => 0.08 + 0.92 * f);
  const shade = useTransform(facing, (f) => 0.1 + 0.9 * f * f);
  const gxPct = useMotionTemplate`${gx}%`;
  const gyPct = useMotionTemplate`${gy}%`;

  const settle = (to: number, velocity: number, instant: boolean) => {
    if (spin.current) spin.current.stop();
    target.current = to;
    if (instant || reduce) turn.jump(to);
    else spin.current = animate(turn, to, { type: 'spring', stiffness, damping, velocity, restDelta: 0.05 });
    const next = isBack(to);
    if (next === shownRef.current) return;
    shownRef.current = next;
    if (!controlled) setInner(next);
    if (onFlipChange) onFlipChange(next);
  };
  const flip = (instant: boolean) => {
    const base = target.current;
    settle(isBack(base) ? base - 180 : base + 180, 0, instant);
  };
  const rest = () => {
    tiltX.set(0);
    tiltY.set(0);
    sheen.set(0);
    lift.set(1);
  };

  useEffect(() => {
    if (!controlled || isBack(target.current) === flipped) return;
    const base = target.current;
    if (spin.current) spin.current.stop();
    target.current = isBack(base) ? base - 180 : base + 180;
    if (reduce) turn.jump(target.current);
    else spin.current = animate(turn, target.current, { type: 'spring', stiffness, damping, restDelta: 0.05 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);
  useEffect(() => () => { if (spin.current) spin.current.stop(); }, []);
  useEffect(() => {
    if (disabled || reduce || !tilt) rest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, reduce, tilt]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0 || grip.current || isInteractive(e)) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch { /* capture is best-effort */ }
    if (spin.current) spin.current.stop();
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      base: turn.get(),
      moved: false,
      slop: e.pointerType === 'touch' ? SLOP.coarse : SLOP.fine,
      hist: [],
    };
    if (!reduce) lift.set(0.995);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = grip.current;
    if (g && g.id === e.pointerId) {
      const d = axis === 'x' ? e.clientY - g.y : e.clientX - g.x;
      if (!g.moved) {
        if (Math.abs(d) < g.slop || !draggable || reduce) return;
        g.moved = true;
        setDragging(true);
        lift.set(hoverScale);
        tiltX.set(0);
        tiltY.set(0);
        sheen.set(0);
      }
      const bounds = e.currentTarget.getBoundingClientRect();
      const span = dragDistance > 0 ? dragDistance : Math.max(1, axis === 'x' ? bounds.height : bounds.width);
      const deg = g.base + (axis === 'x' ? -1 : 1) * (d / span) * 180;
      turn.set(deg);
      const now = performance.now();
      g.hist.push({ t: now, v: deg });
      while (g.hist.length > 2 && now - g.hist[0].t > HISTORY_MS) g.hist.shift();
      return;
    }
    if (!tilt || reduce || disabled || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1);
    const py = clamp((e.clientY - r.top) / r.height, 0, 1);
    tiltX.set((0.5 - py) * 2 * tiltMax);
    tiltY.set((px - 0.5) * 2 * tiltMax);
    gx.set(px * 100);
    gy.set(py * 100);
    sheen.set(1);
  };
  const release = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const g = grip.current;
    if (!g || g.id !== e.pointerId) return;
    grip.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    } catch { /* capture is best-effort */ }
    setDragging(false);
    if (e.pointerType === 'touch' || !rootRef.current || !rootRef.current.matches(':hover')) rest();
    else if (!reduce) lift.set(hoverScale);
    if (!g.moved) {
      if (!cancelled && flipOnClick) flip(false);
      else settle(target.current, 0, false);
      return;
    }
    const here = turn.get();
    let velocity = 0;
    const a = g.hist[0];
    const b = g.hist[g.hist.length - 1];
    if (!cancelled && a && b && b.t > a.t && performance.now() - b.t < 60) {
      velocity = ((b.v - a.v) / (b.t - a.t)) * 1000;
    }
    const to = cancelled ? target.current : clamp(snap(here + velocity * FLING), snap(here) - 180, snap(here) + 180);
    settle(to, velocity, false);
  };
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (disabled || isInteractive(e)) return;
    if (e.detail === 0) flip(false);
  };

  const rotorStyle = {
    transform: axis === 'x' ? turnX : turnY,
    '--fc-gx': gxPct,
    '--fc-gy': gyPct,
    '--fc-sheen': sheen,
  } as MotionStyle;

  const flipButton = (label: string) => (showFlipButton ? (
    <button
      type="button"
      className="flip-card__flipbtn"
      aria-pressed={shown}
      aria-label={ariaLabel + ' — ' + label}
      disabled={disabled}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => { e.stopPropagation(); if (!disabled) flip(false); }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 4v4h-4M4 20v-4h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> {label}
    </button>
  ) : null);

  return (
    <div
      ref={rootRef}
      className={'flip-card' + (className ? ' ' + className : '')}
      data-axis={axis}
      data-flipped={shown ? 'true' : 'false'}
      data-draggable={draggable && !disabled && !reduce ? '' : undefined}
      data-dragging={dragging ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-fade={reduce ? (shown ? 'back' : 'front') : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => release(e, false)}
      onPointerCancel={(e) => release(e, true)}
      onLostPointerCapture={(e) => release(e, true)}
      onPointerEnter={(e) => {
        if (!reduce && !disabled && e.pointerType !== 'touch') lift.set(hoverScale);
      }}
      onPointerLeave={() => {
        if (!grip.current) rest();
      }}
      onClick={onClick}
      onDragStart={(e) => e.preventDefault()}
      style={{
        '--fc-w': width ? width + 'px' : '100%',
        '--fc-h': height ? height + 'px' : 'auto',
        '--fc-radius': radius + 'px',
        '--fc-bg': background,
        '--fc-ink': color,
        '--fc-shadow': shadowColor,
        '--fc-shadow-o': shadowOpacity,
        '--fc-glare': glareOpacity,
      } as CSSProperties}
    >
      {shadow ? (
        <m.span
          className="flip-card__shadow"
          aria-hidden="true"
          style={axis === 'x' ? { scaleY: spread, opacity: shade } : { scaleX: spread, opacity: shade }}
        />
      ) : null}
      <m.div className="flip-card__rotor" style={reduce ? undefined : rotorStyle}>
        <div className="flip-card__face flip-card__face--front" aria-hidden={shown} inert={shown}>
          <div className="flip-card__content">{front}</div>
          {flipButton(flipLabelFront)}
          {glare ? <span className="flip-card__glare" aria-hidden="true" /> : null}
        </div>
        <div className="flip-card__face flip-card__face--back" aria-hidden={!shown} inert={!shown}>
          <div className="flip-card__content">{back}</div>
          {flipButton(flipLabelBack)}
          {glare ? <span className="flip-card__glare" aria-hidden="true" /> : null}
        </div>
      </m.div>
    </div>
  );
}
