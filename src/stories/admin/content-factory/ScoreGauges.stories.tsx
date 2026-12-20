import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Gauges, ScoreRing } from '../../../components/admin/content-factory/ContentFactory';

const meta = {
  title: 'Admin/Content Factory/Score Gauges',
  component: Gauges,
  parameters: { layout: 'padded', docs: { description: { component:
    'Existing gauges: circular score ring on board cards (80+ green, 65–79 amber, under 65 fire), HUD stat cards, and the Cloudflare neuron fuel gauge. A held post with no score says No Score — never a blank or a fake zero.' } } },
} satisfies Meta<typeof Gauges>;
export default meta;
type Story = StoryObj<typeof meta>;
export const AllGauges: Story = {};
export const RingBands: Story = { render: () => (
  <div className="cf" style={{ display:'flex', gap:24 }}>
    {[95,82,80,71,65,44].map((s) => <ScoreRing key={s} score={s} />)}
    <ScoreRing score={null} />
  </div>) };
