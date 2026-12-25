import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
const meta = { title: 'Root/Homepage Clarity' } satisfies Meta;
export default meta;
// Mock for Brian Dec 24 root clarity (jobhunter07.com#25, Support #39). Item 2 rename skipped by Brian.
export const Hero: StoryObj = { render: () => (
  <div style={{ fontFamily: '"DM Sans",system-ui,sans-serif', color: '#18261E', background: '#F5F7F6', maxWidth: 760, padding: 32, lineHeight: 1.55 }}>
    <p style={{ color: '#C75109', fontWeight: 800, letterSpacing: 2 }}>YOU HUNT. YOU CHOOSE. YOU STRIKE.</p>
    <p style={{ fontSize: 19, fontWeight: 700 }}>Job matching with pay shown up front and replies within 48 hours. Free for job seekers.</p>
    <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 48 }}>Either Side Hunts. <span style={{ color: '#C75109' }}>Neither Is Prey.</span></h1>
    <div style={{ background: '#fff', border: '2px solid #C9DCCF', borderLeft: '6px solid #C75109', borderRadius: 16, padding: 24, maxWidth: 600 }}>
      <span style={{ background: '#446B54', color: '#fff', fontWeight: 800, fontSize: 13, borderRadius: 999, padding: '2px 12px' }}>EXAMPLE MATCH CARD</span>
      <h3 style={{ fontFamily: 'Georgia,serif' }}>Senior .NET Developer — $70–$76/hr · Remote · W2</h3>
      <p>All 5 hard gates passed. Salary shown before you apply, reply within 48 hours.</p>
      <div style={{ height: 12, background: '#C9DCCF', borderRadius: 999 }}><div style={{ height: '100%', width: '86%', background: '#C75109', borderRadius: 999 }} /></div>
      <p><strong>Fit Score 86 / 100</strong> — example only, sample data, not a real listing.</p>
    </div>
    <p>Fit Score: gates first, then Gap Coverage 40 · Skill Depth And Recency 25 · Seniority 15 · Preferences 10 · Availability And Speed 10. 80+ card, 65–79 review, below 65 no match. Nobody reaches 80 = no card forced, hunt stays open.</p>
    <p><strong>7 days free, then $50/month</strong> — card required, cancel before day 7 and pay nothing. Cohorts secondary. Founding Members: 0 · Revenue: $0.</p>
    <p>Footer: Privacy Policy · Terms. Menu labels Hunt / Bounty unchanged (Brian skipped rename).</p>
  </div>) };
