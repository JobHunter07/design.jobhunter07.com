import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Foundations/Content And Voice' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 820, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Content And Voice Rules</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2, marginBottom: 14 }} />
    <p>Plain words, short lines, visual first. Title Case headings, sentence-case body. Seekers free forever; Talent Hunter means employer only; Skills needed never Gaps; no coin wording on Bounty/Admin; sample data always labelled; terms (card, price, cancel) stated at the CTA, never buried.</p>
    
  </div>) };
