import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Bounty/Guidelines' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 760, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Bounty — Talent Hunters</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2 }} />
    <p>Talent Hunter means employer only. Both free weeks labelled with card terms at every CTA. No coin wording anywhere. Sample data labelled, intercept in place, never eject.</p>
    <p>Deep sage #1E3A2C, sage #446B54, burnt orange #E86A2C, gold #E9B44C, cream #F7F1E3. Title Case headings, sentence-case body, orange = primary action only, no blue/purple.</p>
  </div>) };
