import type { Meta, StoryObj } from '@storybook/nextjs-vite';

/* Mock for admin#3 / hunt#16 (Dec 22, 2026): headline Users counts unique
 * real people; disposable-domain signups get their own line and are never
 * folded into the headline or silently dropped. Figures are illustrative. */
function FunnelMock() {
  const rows: Array<[string, string]> = [
    ['Users', '11'],
    ['Users In Last 7 Days', '6'],
    ['Disposable-Domain Signups', '3'],
    ['Profiles Started', '3'],
    ['Profiles Completed', '2'],
    ['Profiles In Progress', '1'],
    ['Needs Total', '0'],
    ['Needs Live', '0'],
    ['Founding Members', '0'],
    ['MRR', '$0/mo'],
    ['Survey Responses', '0'],
    ['GA Funnel Events', 'Not Connected Yet'],
  ];
  return (
    <div style={{ maxWidth: 720, background: '#fff', border: '1px solid #e5ddcb', borderRadius: 16, padding: 24, fontFamily: 'Georgia, serif' }}>
      <h2 style={{ marginTop: 0 }}>First-Customer + First-Profile Funnel</h2>
      {rows.map(([label, value]) => (
        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0e8d8' }}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
      <p style={{ color: '#555', fontSize: 14 }}>
        Users counts unique real people; disposable-domain signups are shown
        on their own line and never folded into that headline.
      </p>
    </div>
  );
}

const meta = {
  title: 'Admin/Business Stats/Funnel Disposable Line',
  component: FunnelMock,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof FunnelMock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Funnel: Story = {};
