import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Accessibility' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Accessibility</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <p>Contrast AA minimum on text; orange primary carries white text at large/bold sizes only. Focus ring gold/orange, always visible, never blue default. Tap targets 44px. Labels on every field, errors in words not color alone. Motion respects prefers-reduced-motion.</p>
    
  </div>) };
