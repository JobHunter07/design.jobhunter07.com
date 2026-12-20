import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Typography' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Typography</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <div style={{fontFamily:'Georgia,serif',fontSize:40,fontWeight:700}}>You Hunt. You Choose. You Strike.</div><p>Display/headings Georgia or DM Serif Display, Title Case. Body DM Sans, sentence case, 16-18px, line-height 1.55. Labels 12px bold letter-spaced uppercase.</p>
    
  </div>) };
