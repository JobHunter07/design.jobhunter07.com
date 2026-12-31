import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { device } from '../blog-v2/viewports';

// Admin > Dashboard / Admin Portal home (Brian, Dec 31 2026).
// Layout rule: the right rail (Quick Stats / Pending Changes /
// Recent Audit) lives ONLY here, on the Dashboard / Admin Portal
// home. Every other Admin view — Users & Roles, Settings, Stripe,
// Themes, Content Factory, Audit Log — removes the right rail and
// the main column takes the full width, every pixel. The left nav
// is never removed and is expanded by default in every view.
const meta = {
  title: 'Admin/Dashboard',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Admin Portal home — the ONLY Admin view with a right rail (Quick Stats, Pending Changes, Recent Audit). All other Admin views are full-width with no rail. Left nav expanded by default everywhere.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const NAV = ['Admin Portal', 'Business Stats', 'Operational Costs',
  'Matching & Hunts', 'Sites', 'Themes', 'Users & Roles', 'Stripe',
  'Tom Chats', 'Content Factory', 'AI Center', 'Settings', 'Audit Log'];
const card: React.CSSProperties = {
  background: '#fff', border: '1px solid #b9cbb2', borderRadius: 14,
  padding: 16, boxSizing: 'border-box', width: '100%',
};

function Dashboard({ stacked = false }: { stacked?: boolean }) {
  return (
    <div style={{
      display: 'grid', width: '100%', maxWidth: 'none', margin: 0,
      gridTemplateColumns: stacked ? '1fr' : '304px minmax(0,1fr) 320px',
      gap: 16, padding: 16, boxSizing: 'border-box', alignItems: 'start',
      background: '#faf6ec', minHeight: '100vh',
      fontFamily: '"DM Sans", system-ui, sans-serif', color: '#24352a',
    }}>
      <aside aria-label="Admin Views" style={{
        background: 'linear-gradient(180deg,#234433,#1e3a2c)',
        borderRadius: 16, padding: 16, boxSizing: 'border-box',
      }}>
        <div style={{ color: '#fff', fontWeight: 700, margin: '0 0 10px' }}>Admin</div>
        {/* Left nav expanded by default — never removed. */}
        <nav aria-expanded="true">
          {NAV.map((label) => (
            <div key={label} aria-current={label === 'Admin Portal' ? 'page' : undefined}
              style={{
                color: label === 'Admin Portal' ? '#fff' : '#d8d2bd',
                fontWeight: label === 'Admin Portal' ? 700 : 400,
                padding: '8px 10px', borderRadius: 8,
                background: label === 'Admin Portal' ? '#c2511d' : 'transparent',
              }}>{label}</div>
          ))}
        </nav>
      </aside>
      <main style={{ minWidth: 0, width: '100%' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', margin: '0 0 6px' }}>Admin Portal</h1>
        <p style={{ margin: '0 0 16px' }}>Everything JobHunter07, at a glance.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
          <div style={card}><div>Founding Members</div><strong style={{ fontSize: 32 }}>0</strong></div>
          <div style={card}><div>Revenue</div><strong style={{ fontSize: 32 }}>$0</strong></div>
          <div style={card}><div>Work Profiles</div><strong style={{ fontSize: 32 }}>0</strong></div>
        </div>
      </main>
      <aside aria-label="Dashboard Summary" style={{ display: 'grid', gap: 12, minWidth: 0 }}>
        <section style={card}><h2 style={{ marginTop: 0 }}>Quick Stats</h2>
          <p>Founding Members: 0<br />Revenue: $0</p></section>
        <section style={card}><h2 style={{ marginTop: 0 }}>Pending Changes</h2>
          <p>Nothing waiting on approval.</p></section>
        <section style={card}><h2 style={{ marginTop: 0 }}>Recent Audit</h2>
          <p>Role changes and config saves land here.</p></section>
      </aside>
    </div>
  );
}

export const WithRightRail: Story = {
  name: 'Dashboard With Right Rail', ...device('desktop1440'),
  render: () => <Dashboard />,
};
export const IPad: Story = {
  name: 'Dashboard iPad', ...device('ipad1180'),
  render: () => <Dashboard />,
};
export const Phone: Story = {
  name: 'Dashboard Phone', ...device('phone390'),
  render: () => <Dashboard stacked />,
};
