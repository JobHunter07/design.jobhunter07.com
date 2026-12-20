import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Brand' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Brand</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <p>Lighter sage green with burnt-orange fire accents — we are not the normal. Deep Sage #1E3A2C · Sage #446B54 · Burnt Orange #E86A2C · Clay #B96A32 · Gold #E9B44C · Cream #F7F1E3.</p><p>Compass-in-dark-square logo lockup on every site; only the subline changes. Never recolor or stretch the compass.</p>
    
  </div>) };
