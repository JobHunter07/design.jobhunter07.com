import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React, { useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import FlipCard from '../../components/cards/FlipCard';
import { tokens } from '../../design/tokens/theme';

/* Hunt FlipCard contract (design#26, hunt#56, bounty#38).
   Brian Dec 29 React Bits FlipCard, adapted: white radius 16, sage
   #446B54 / orange #C75109, DM Serif/Sans Title Case, tilt 5 / glare
   0.08 / hoverScale 1.01 (ADD rule, iPad), spring stiffness 170 /
   damping 20, perspective 1100, explicit 48px Flip For Details toggle
   (aria-pressed), inner buttons never flip, inert hidden face,
   pan-y drag vs scroll, reduced-motion fade, auto height.
   React Bits MIT + Commons Clause — see THIRD_PARTY_NOTICES.md;
   never in template packs. */

const face: React.CSSProperties = {
  padding: 20,
  background: '#fff',
  fontFamily: '"DM Sans", system-ui, sans-serif',
  color: tokens.ink,
  lineHeight: 1.5,
};
const h3: React.CSSProperties = { fontFamily: '"DM Serif Display", Georgia, serif', margin: '0 0 4px' };
const sectionH: React.CSSProperties = { ...h3, color: tokens.sage, margin: '12px 0 6px' };
const pill: React.CSSProperties = {
  display: 'inline-flex', padding: '3px 10px', borderRadius: 999,
  background: tokens.sageTint, color: tokens.sageDark, fontSize: 12, fontWeight: 700,
};
const btn: React.CSSProperties = {
  minHeight: 48, padding: '12px 20px', borderRadius: 12, border: 0,
  background: tokens.sage, color: '#fff', fontWeight: 700, cursor: 'pointer',
};
const ghostBtn: React.CSSProperties = { ...btn, background: 'transparent', color: tokens.sage, border: `1px solid ${tokens.sage}` };

function Front() {
  return (
    <div style={face}>
      <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '.14em', textTransform: 'uppercase', color: '#C75109' }}>Example Hunt Card</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <h3 style={h3}>Senior .NET Developer</h3>
          <div style={{ color: tokens.muted, fontSize: 14 }}>EPIC · HealthBridge</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 58, height: 58, borderRadius: '50%', border: `5px solid ${tokens.sage}`, display: 'grid', placeItems: 'center', fontWeight: 700 }}>86</div>
          <div style={{ fontSize: 12, color: tokens.muted }}>Fit Score</div>
        </div>
      </div>
      <p><b>$72–$78/hr</b> <span style={pill}>100% Remote</span> <span style={pill}>W2 Contract</span></p>
      <p><b>5 Of 5 Gates Pass</b> — pay clears your floor at the bottom of the band.</p>
      <p>{['Pay', 'Remote', 'Contract Shape', 'Work Authorization', 'Availability'].map((g) => <span key={g} style={{ ...pill, marginRight: 6, marginBottom: 6 }}>{g}: Pass</span>)}</p>
      <p><b>Skills Needed:</b> {['C#', '.NET', 'Azure', 'SQL'].map((s) => <span key={s} style={{ ...pill, marginRight: 6 }}>{s}</span>)}</p>
      <p><b>Interview Process:</b> 6 stages, stated up front</p>
      <p><b>48-Hour Reply Clock:</b> no ghosting — silence expires the match.</p>
    </div>
  );
}

function Back({ onReply }: { onReply?: () => void }) {
  return (
    <div style={face}>
      <h3 style={h3}>Card Details</h3>
      <div style={{ color: tokens.muted, fontSize: 14 }}>Senior .NET Developer · EPIC · HealthBridge</div>
      <h4 style={sectionH}>Skills Needed</h4>
      <p>{['C#', '.NET', 'Azure', 'SQL'].map((s) => <span key={s} style={{ ...pill, marginRight: 6 }}>{s}</span>)}</p>
      <h4 style={sectionH}>Five Hard Gates</h4>
      {['Pay', 'Remote', 'Contract Shape', 'Work Authorization', 'Availability'].map((g) => (
        <p key={g} style={{ margin: '4px 0' }}><span style={pill}>Pass</span> <b>{g}</b></p>
      ))}
      <p style={{ fontSize: 14 }}>A failed gate is always shown as Fail — never hidden.</p>
      <h4 style={sectionH}>Interview Process</h4>
      <p>6 stages, stated up front — inside your limits, no unpaid take-home.</p>
      <p><b>48-Hour Reply Clock:</b> reply inside 48 hours or the match expires.</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" style={btn} onClick={onReply}>Reply</button>
        <button type="button" style={ghostBtn}>Pass</button>
      </div>
    </div>
  );
}

function Demo({ defaultFlipped = false, maxWidth = 560, note }: { defaultFlipped?: boolean; maxWidth?: number; note?: string }) {
  const [replies, setReplies] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div style={{ maxWidth, fontFamily: '"DM Sans", system-ui, sans-serif' }}>
          {note ? <p style={{ color: tokens.muted }}>{note}</p> : null}
          <FlipCard
            ariaLabel="Example Hunt Card: Senior .NET Developer"
            defaultFlipped={defaultFlipped}
            front={<Front />}
            back={<Back onReply={() => setReplies((n) => n + 1)} />}
          />
          <p aria-live="polite">Reply clicks: {replies} — clicking Reply never flips the card.</p>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

const meta = {
  title: 'Hunt/FlipCard',
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Hunt match FlipCard: front role/pay/remote/Fit Score/gates summary + Flip For Details; back Skills needed, gate-by-gate pass/fail, interview process, 48-hour clock, Reply/Pass. Drag/flick, tap chrome, or Enter/Space on the flip toggle. Inner buttons never flip.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const FrontState: Story = { render: () => <Demo /> };
export const BackState: Story = { render: () => <Demo defaultFlipped /> };
export const DragFlick: Story = {
  render: () => <Demo note="Drag or flick the card sideways — it settles on the spring (stiffness 170, damping 20). Vertical touch still scrolls (pan-y)." />,
};
export const ReducedMotion: Story = {
  render: () => <Demo note="With prefers-reduced-motion on, the 3D turn becomes a short fade and tilt/glare stop. Emulate reduced motion in DevTools/Storybook to see it." />,
  parameters: { chromatic: { prefersReducedMotion: 'reduce' } },
};
export const Phone: Story = {
  render: () => <Demo maxWidth={390} note="Phone width: height is content-sized (taller face wins) — nothing clips at a fixed 400px." />,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
export const InnerButtonDoesNotFlip: Story = {
  render: () => <Demo defaultFlipped note="Click Reply on the back: the counter rises, the card stays on its back." />,
};
