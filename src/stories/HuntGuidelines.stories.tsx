import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Hunt/Guidelines' } satisfies Meta;
export default meta;
export const Rules: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: tokens.ink, maxWidth: 760, lineHeight: 1.55 }}>
    <h1 style={{ fontFamily: 'Georgia,serif', color: tokens.deepSage }}>Hunt — Seekers</h1>
    <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2 }} />
    <p>Seekers free forever, said plainly. White cards, Skills needed never Gaps, five hard gates before Fit Score, example data always labelled. One primary action per screen.</p>
    <p>Deep sage #1E3A2C, sage #446B54, burnt orange #E86A2C, gold #E9B44C, cream #F7F1E3. Title Case headings, sentence-case body, orange = primary action only, no blue/purple.</p>
  </div>) };
