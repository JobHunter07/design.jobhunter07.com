import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Hunt/Card Affordances' } satisfies Meta;
export default meta;
export const WholeCardLinks: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 760, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Hunt — Card Affordances</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2 }} />
    <p><b>Rule (Clarity dead clicks, Dec 20 2026):</b> a card-shaped surface that looks clickable must act anywhere on the card. Stretched-link the whole card to its one destination, honest pointer cursor, hover lift, visible focus ring. Never leave only a small footer link working inside an inert card.</p>
    <p>Applies to the Example Hunt Card (to Hunts Board), Five Gates card (to Work Profile), 1-2-3 step rows (each to its preview), and SEO cards. Mock/preview chrome controls either navigate, prompt sign-in, or are removed — no inert nav, search, bell, or sidebar rows.</p>
    <div style={{ position: 'relative', background: '#fff', border: '1px solid #D8D0BA', borderTop: `4px solid ${tokens.burntOrange}`, borderRadius: 18, padding: '20px 24px', cursor: 'pointer', maxWidth: 408 }}>
      <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '.14em', textTransform: 'uppercase', color: tokens.burntOrange }}>Example Hunt Card</div>
      <h3 style={{ fontFamily: 'Georgia,serif', margin: '8px 0 4px' }}>Senior .NET Developer</h3>
      <p style={{ margin: 0 }}>$72–$78/hr · 100% remote · W2 contract</p>
      <p><a href="https://hunt.jobhunter07.com/#hunts-board" style={{ color: tokens.deepSage, fontWeight: 700 }}>See the Hunts Board example</a> — whole card is the link.</p>
    </div>
  </div>) };
