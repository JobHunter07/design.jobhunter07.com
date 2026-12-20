import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Spacing' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Spacing</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <p>4px base scale: 4 · 8 · 12 · 16 · 24 · 32 · 48. Cards radius 14-16px, pills fully round, tap targets at least 44px. Measure alignment in real pixels, never eyeball.</p>
    
  </div>) };
