import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React, { useState } from 'react';
import BranchedMenu from '../../components/branched-menu/BranchedMenu.jsx';
import { device } from '../blog-v2/viewports';

// Admin > Branched Menu (Brian, Dec 29 2026, admin#17). React Bits
// BranchedMenu (MIT + Commons Clause, attribution in the component
// header; never in template packs) as the Admin sidebar: Admin views
// + Config Groups branch from a trunk, SVG line traces to the active
// pick, marker glides. Live Admin uses Material Symbols Rounded
// element icons; this story uses inline SVG stand-ins so Storybook
// needs no icon font. rowHeight 48 touch, sage #446B54 / dark
// #17352A ink on a white card in the dark sidebar, burnt-orange
// #C75109 active line, DM Sans, reduced-motion instant.
const meta = {
  title: 'Admin/Branched Menu',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Admin sidebar navigation. Collapsible sections (aria-expanded), aria-current="page" on the active view, keyboard arrows/Home/End plus Enter/Space, hash routing in live Admin (#themes, legacy #ai-center). Hunt/Bounty only if Brian asks.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const dot = (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const NAV: Array<[string, string, string?]> = [
  ['portal', 'Admin Portal'], ['stats', 'Business Stats'],
  ['costs', 'Operational Costs'], ['matching', 'Matching & Hunts', '65–79'],
  ['sites', 'Sites', '3'], ['themes', 'Themes'], ['chats', 'Tom Chats'],
  ['factory', 'Content Factory'], ['aicenter', 'AI Center'],
  ['settings', 'Settings'], ['audit', 'Audit Log'],
];
const CFG: Array<[string, string]> = [
  ['pricing', 'Pricing & MRR'], ['matching', 'Matching'],
  ['cola', 'COLA'], ['analytics', 'Analytics & Surveys'],
];

function Shell({ start = 'themes' }: { start?: string }) {
  const [active, setActive] = useState(start);
  const items = [
    { label: 'Admin', children: NAV.map(([value, label, badge]) => ({ value, label, badge, icon: dot })) },
    { label: 'Config Groups', children: CFG.map(([value, label]) => ({ value: 'config:' + value, label, icon: dot })) },
  ];
  return (
    <div style={{ background: '#faf6ec', minHeight: '100vh', padding: 24, fontFamily: '"DM Sans", system-ui, sans-serif' }}>
      <aside style={{ background: 'linear-gradient(180deg,#234433,#1e3a2c)', borderRadius: 16, padding: 16, width: 304, maxWidth: '100%' }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: '10px 6px 12px', overflow: 'hidden' }}>
          <BranchedMenu items={items} defaultOpen={[0, 1]} active={active}
            onSelect={setActive} color="#17352A" accentColor="#C75109"
            lineColor="#446B54" width={240} rowHeight={48} indent={32} trunk={10}
            ariaLabel="Admin Views" />
        </div>
        <div style={{ color: '#9db8a6', fontSize: 12, letterSpacing: '.14em', fontWeight: 700, margin: '14px 8px 6px' }}>
          SITES UNDER MANAGEMENT
        </div>
        <div style={{ color: '#d8d2bd', fontSize: 13.5, padding: '5px 12px' }}>● hunt.jobhunter07.com — live</div>
      </aside>
      <p style={{ color: '#22302a' }}>Active: {active}</p>
    </div>
  );
}

export const Sidebar: Story = { ...device('desktop1440'), render: () => <Shell /> };
export const SidebarIPad: Story = { name: 'Sidebar iPad', ...device('ipad1180'), render: () => <Shell /> };
export const SidebarPhone: Story = { name: 'Sidebar Phone', ...device('phone390'), render: () => <Shell /> };
export const ConfigActive: Story = {
  name: 'Config Group Active', ...device('desktop1440'),
  render: () => <Shell start="config:pricing" />,
};
