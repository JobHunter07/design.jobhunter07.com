import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Admin/Guidelines' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, width: '100%', maxWidth: 'none', margin: 0, padding: 24, boxSizing: 'border-box', lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Admin — Brian Only</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2 }} />
    <p>Google-only sign-in, no magic link. Dark slate data cards, collapsible left sections, context panels only where they earn space. No coin wording. Honest numbers, never invented stats.</p>
    <h2>Layout: Right Rail Only On The Dashboard</h2>
    <p>The right rail — Quick Stats, Pending Changes, Recent Audit — lives <strong>only</strong> on the Dashboard / Admin Portal home (Admin/Dashboard). Every other Admin view removes the right rail and the main column takes the full width, every pixel, with no max-width cap: Users &amp; Roles (Master–Detail only), Settings, Stripe, Themes, Content Factory, Audit Log.</p>
    <p>The left nav is never removed and is expanded by default in every Admin view. Do not remove left panels to make room — the space comes from dropping the right rail.</p>
    <p>Deep sage #1E3A2C, sage #446B54, burnt orange #E86A2C, gold #E9B44C, cream #F7F1E3. Title Case headings, sentence-case body, orange = primary action only, no blue/purple.</p>
  </div>) };
