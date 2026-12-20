import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Design Principles' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Design Principles</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <p>Global rules for every JobHunter07 site. Site sections inherit Foundations — a site never overrides a foundation token or rule locally.</p><p>✅ One thing per screen; assume a bad case of ADD, hold the hand. ✅ Orange means the one primary action. ✅ Honest numbers, labelled sample data, never invented stats.</p><p>🚫 No default blue/purple anywhere. 🚫 No competing primaries. 🚫 No hiding a fail or skipping a hard gate.</p>
    
  </div>) };
