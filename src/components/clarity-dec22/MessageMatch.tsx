import React from 'react';

// Clarity Dec 22 #6 mock: LinkedIn landings bounce under 30s because the
// first screen does not repeat the post promise. Promise strip first,
// one thing per screen, hand-holding. Sage + burnt orange, white cards,
// Title Case headings. No coin wording on Bounty. No em dashes in copy.
const sage = '#446B54';
const sageDark = '#17352A';
const cta = '#C75109';
const border = '#C9DCCF';
const pale = '#F5F9F6';
const sans = "'DM Sans', system-ui, sans-serif";

export const HUNT_PROMISES = [
  ['Pay Shown Up Front', 'The range is on the card before any call'],
  ['Answer In 48 Hours', 'Silence expires the match, both sides'],
  ['One Card At A Time', 'Only roles that clear your gates reach you'],
  ['Free Forever', 'Seekers never pay, no card asked'],
] as const;

export const BOUNTY_PROMISES = [
  ['Pay Shown Up Front', 'Post the real range and the whole process'],
  ['Answer In 48 Hours', 'Silence expires the match, both sides'],
  ['One Card At A Time', 'Only seekers who clear all 5 gates'],
  ['Seekers Free Forever', 'The person looking never pays'],
] as const;

export function PromiseStrip({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }} aria-label="What you get">
      {items.map(([title, sub]) => (
        <div key={title} style={{ background: '#fff', border: `1px solid ${border}`, borderRadius: 16, padding: '14px 16px', flex: '1 1 200px' }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: sageDark }}>{title}</div>
          <div style={{ fontSize: 14, lineHeight: 1.45, color: '#40544A', marginTop: 3 }}>{sub}</div>
        </div>
      ))}
    </div>
  );
}

function Shell({ sub, children }: { sub: string; children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: sans, background: pale, color: sageDark, padding: '28px 24px 40px', minHeight: 640 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 1100, margin: '0 auto 28px' }}>
        <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ background: sageDark, color: '#fff', width: 38, height: 38, borderRadius: 9, display: 'grid', placeItems: 'center', fontSize: 20 }} aria-hidden="true">◎</span>
          <span><strong style={{ fontSize: 18 }}>JobHunter07</strong><br /><small style={{ letterSpacing: '0.08em', color: sage }}>{sub}</small></span>
        </span>
        <span style={{ background: cta, color: '#fff', fontWeight: 700, padding: '11px 20px', borderRadius: 26 }}>Start Free</span>
      </header>
      <main style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</main>
    </div>
  );
}

export function HuntMessageMatch() {
  return (
    <Shell sub="SEEKER APP">
      <p style={{ color: sage, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: 13, margin: '0 0 8px' }}>The Hunting Ground</p>
      <h1 style={{ fontSize: 44, lineHeight: 1.1, margin: '0 0 14px', maxWidth: 720 }}>You Hunt. You Choose. <span style={{ color: sage }}>You Strike.</span></h1>
      <p style={{ fontSize: 18, lineHeight: 1.55, maxWidth: 680, margin: '0 0 22px' }}>
        Build one Work Profile, set your pay floor, and only roles that clear your must-haves reach you. <strong>Seekers are free forever. No card, nothing to pay.</strong>
      </p>
      <PromiseStrip items={HUNT_PROMISES} />
      <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ background: cta, color: '#fff', fontWeight: 800, fontSize: 17, padding: '15px 26px', borderRadius: 28 }}>Start Free, Build Your Work Profile</span>
        <span style={{ fontSize: 15, color: '#40544A' }}>One sign-in. Your first sign-in creates your account.</span>
      </div>
    </Shell>
  );
}

export function BountyMessageMatch() {
  return (
    <Shell sub="TALENT HUNTER">
      <span style={{ background: '#fff', border: `1px solid ${border}`, borderRadius: 26, padding: '7px 14px', fontWeight: 700, fontSize: 14 }}>● Free Week, No Card, Unlimited Access</span>
      <p style={{ color: sage, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: 13, margin: '18px 0 8px' }}>The Talent Hunter Side Of JobHunter07</p>
      <h1 style={{ fontSize: 44, lineHeight: 1.1, margin: '0 0 14px', maxWidth: 760 }}>Post One Need. <span style={{ color: sage }}>Meet People Who Already Fit It.</span></h1>
      <p style={{ fontSize: 18, lineHeight: 1.55, maxWidth: 700, margin: '0 0 22px' }}>
        Post a role once with pay, skills, and terms. You meet seekers who already pass every requirement. No resume pile, no silence.
      </p>
      <PromiseStrip items={BOUNTY_PROMISES} />
      <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ background: cta, color: '#fff', fontWeight: 800, fontSize: 17, padding: '15px 26px', borderRadius: 28 }}>Start Your Free Week</span>
        <span style={{ fontSize: 15, color: '#40544A', maxWidth: 520 }}>
          Founding Cohort 1 is $50/month locked for life while subscribed. Joining starts its own free week, card required, cancel before day 7 to pay nothing.
        </span>
      </div>
    </Shell>
  );
}
