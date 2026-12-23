import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../../design/tokens/theme';
import { device } from '../blog-v2/viewports';

// Bounty mirror Hunt (Brian 2026-12-23, JobHunter07/bounty#24).
// Mock first: boxed contained layout, dark header inside the rounded
// container, left hero + promise cards + auth card, right example card
// (Fit Score bar, gates, 48-hour clock) + dark Five Gates panel.
// White cards keep dark text in both themes (Ticket #1 lesson).
const meta = { title: 'Bounty/Mirror Hunt Home', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const promise: Array<[string, string]> = [
  ['Pay Shown Up Front', 'Post the real range and the whole process'],
  ['Answer In 48 Hours', 'Silence expires the match, both sides'],
  ['One Card At A Time', 'Only seekers who clear all 5 gates'],
  ['Seekers Free Forever', 'The person looking never pays'],
];
const gates = ['Pay', 'Remote', 'Contract Shape', 'Work Authorization', 'Availability'];

function Mock() {
  return (
    <div style={{ background: '#EFEAD9', padding: '24px 40px 60px', fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink }}>
      <div style={{ maxWidth: 1078, margin: '0 auto', border: `1px solid ${tokens.border}`, borderRadius: 18, overflow: 'hidden', background: '#FAF5EA', boxShadow: '0 10px 32px rgba(34,48,31,.14)' }}>
        <header style={{ background: tokens.sageDark, color: '#F7F3E6', display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', minHeight: 68 }}>
          <strong style={{ fontFamily: 'Georgia,serif', fontSize: 20 }}>JobHunter07</strong>
          <span style={{ fontSize: 13, color: '#E3EBD8' }}>What Bounty Is · Inside Bounty · How Matching Works · Free Week · Plans · Questions</span>
          <span style={{ marginLeft: 'auto', fontSize: 13.5, fontWeight: 700 }}>Sign In</span>
          <span style={{ background: tokens.clay, color: '#FFF7EC', borderRadius: 999, padding: '10px 16px', fontSize: 13.5, fontWeight: 700 }}>Start Your Free Week</span>
        </header>
        <section style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 408px', gap: 44, padding: '48px 44px 44px' }}>
          <div>
            <span style={{ background: '#F6E8C8', border: '1px solid #C9932B', borderRadius: 999, padding: '7px 14px', fontSize: 13.5, fontWeight: 700 }}>Free Week — No Card · Unlimited Access</span>
            <p style={{ color: tokens.clay, fontSize: 12.5, fontWeight: 800, letterSpacing: '.18em', textTransform: 'uppercase', margin: '18px 0 10px' }}>The Talent Hunter Side Of JobHunter07</p>
            <h1 style={{ fontFamily: 'Georgia,serif', fontWeight: 400, fontSize: 50, lineHeight: 1.08, margin: 0 }}>Post One Need. <span style={{ color: tokens.sage }}>Meet People Who Already Fit It.</span></h1>
            <p style={{ color: '#43534A', fontSize: 17, lineHeight: 1.55 }}>Post a role once — pay, skills, and terms. Bounty shows you candidates who already pass every requirement, with names hidden until both sides say yes. No résumé pile, no silence.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, margin: '18px 0' }}>
              {promise.map(([t, d]) => (
                <div key={t} style={{ background: '#FFFFFF', color: '#22302A', border: '1px solid #DCE7D8', borderRadius: 14, padding: '12px 14px' }}>
                  <strong style={{ display: 'block', fontSize: 15 }}>{t}</strong>
                  <span style={{ fontSize: 13.5, color: '#43534A' }}>{d}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#FFFFFF', color: '#22302A', border: '1px solid #E2D9C2', borderTop: `4px solid ${tokens.clay}`, borderRadius: 18, padding: '22px 26px' }}>
              <strong>Continue With Google</strong>{' '}
              <span style={{ background: '#C75109', color: '#fff', borderRadius: 999, padding: '2px 9px', fontSize: 12, fontWeight: 700 }}>Fastest</span>
              <p style={{ color: '#43534A', fontSize: 14 }}>Identity only at sign-in. Or with email and password below.</p>
              <p style={{ fontSize: 14 }}><u>Sign In</u> · <u>Create Account</u></p>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 14 }}>Email Address</label>
              <div style={{ border: '1.5px solid #CDBE97', borderRadius: 12, padding: '12px 14px', color: '#68766C', margin: '6px 0 12px' }}>you@yourcompany.com</div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 14 }}>Password</label>
              <div style={{ border: '1.5px solid #CDBE97', borderRadius: 12, padding: '12px 14px', color: '#68766C', marginTop: 6 }}>••••••••••••</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ background: '#FFFFFF', color: '#22302A', border: '1px solid #E2D9C2', borderTop: `4px solid ${tokens.clay}`, borderRadius: 18, padding: '24px 26px 16px', boxShadow: '0 14px 34px rgba(34,48,31,.13)' }}>
              <p style={{ color: tokens.clay, fontSize: 12, fontWeight: 800, letterSpacing: '.16em', textTransform: 'uppercase', margin: 0 }}>Example Bounty Card</p>
              <h2 style={{ fontFamily: 'Georgia,serif', fontWeight: 400, fontSize: 24, margin: '6px 0' }}>Senior .NET Developer</h2>
              <p style={{ fontFamily: 'Georgia,serif', fontSize: 30, color: tokens.sageDark, margin: '4px 0 8px' }}>$70–$76/hr</p>
              <p style={{ display: 'flex', gap: 8, margin: 0 }}>
                <span style={{ background: '#EDF3E7', border: '1px solid #DCE7D8', color: tokens.sageDark, borderRadius: 999, padding: '5px 12px', fontSize: 13, fontWeight: 700 }}>100% Remote</span>
                <span style={{ background: '#EDF3E7', border: '1px solid #DCE7D8', color: tokens.sageDark, borderRadius: 999, padding: '5px 12px', fontSize: 13, fontWeight: 700 }}>W2 Contract</span>
              </p>
              <p><strong>All 5 Gates Pass</strong> <span style={{ float: 'right', color: '#43534A', fontSize: 13.5 }}>Pay works</span></p>
              <p style={{ marginBottom: 6 }}><strong>Fit Score 86</strong> <span style={{ float: 'right', color: '#43534A', fontSize: 13.5 }}>Card sent</span></p>
              <div style={{ height: 8, borderRadius: 999, background: '#DCE9DE', overflow: 'hidden' }} role="img" aria-label="Fit Score 86 out of 100">
                <div style={{ width: '86%', height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${tokens.sage}, ${tokens.clay})` }} />
              </div>
              <p><strong>48-Hour Reply Clock</strong> <span style={{ float: 'right', color: '#43534A', fontSize: 13.5 }}>No ghosting</span></p>
              <p style={{ color: '#43534A', fontSize: 14 }}><u>See Inside Bounty</u> — sample data, not a live match.</p>
            </div>
            <div style={{ background: tokens.sageDark, color: '#EDF3EC', borderRadius: 18, padding: '22px 26px' }}>
              <p style={{ color: '#E8B98A', fontSize: 12, fontWeight: 800, letterSpacing: '.16em', textTransform: 'uppercase', margin: 0 }}>Five Gates Run First</p>
              <p style={{ color: '#CFE0D2', fontSize: 14, lineHeight: 1.5 }}>Your must-haves, judged before any call. Pass all five, then Fit Score ranks the match.</p>
              <p style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {gates.map((g) => (
                  <span key={g} style={{ background: 'rgba(255,255,255,.09)', border: '1px solid rgba(255,255,255,.18)', color: '#fff', borderRadius: 999, padding: '7px 13px', fontSize: 13.5, fontWeight: 700 }}>{g}</span>
                ))}
              </p>
              <p style={{ fontSize: 14 }}><u>See How Matching Works</u></p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export const Desktop: Story = { name: 'Bounty Mirror Hunt Desktop', ...device('desktop1440'), render: () => <Mock /> };
export const IPad: Story = { name: 'Bounty Mirror Hunt iPad', ...device('ipad1180'), render: () => <Mock /> };
export const Phone: Story = { name: 'Bounty Mirror Hunt Phone', ...device('phone390'), render: () => <Mock /> };
