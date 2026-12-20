import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { CrewPanels, GeminiCrewPanel, WorkerLine } from '../../../components/admin/content-factory/ContentFactory';

const meta = {
  title: 'Admin/Content Factory/Crew',
  component: CrewPanels,
  parameters: { layout: 'padded', docs: { description: { component:
    'Three crews, same board, same gates: Muse cron crew (release train owner), Cloudflare Workers AI crew (backup publisher, neuron-budgeted), and Gemini Crew (worker-direct free-tier text overflow, QA #19/#20 — editor/research text spends no neurons, creation pace 6 → 8 posts/day, release governed at 10 live/day (QA #22), self-cap 40 calls/day). The nine workers — Researcher, Writer, Editor, SEO, Approver, Publisher, Post Editor, Follow-Upper, Lessons Learned — each open a live console.' } } },
} satisfies Meta<typeof CrewPanels>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ThreeCrews: Story = {};
export const TwinCrews: Story = { name: 'Three Crews (legacy Twin Crews link)' };
export const NeuronGuardNearCap: Story = { args: { neuronPct: 92 } };
export const GeminiArmed: Story = {
  name: 'Gemini Crew — Armed 0/40',
  render: () => <div className="cf"><GeminiCrewPanel /></div>,
};
export const GeminiActive: Story = {
  name: 'Gemini Crew — Active Calls',
  render: () => (
    <div className="cf">
      <GeminiCrewPanel callsToday={17} tokensToday={48210}
        lastCall={{ label: '12m ago', ok: true, detail: 'Editor pass on drafted post.' }} />
    </div>
  ),
};
export const GeminiCapReached: Story = {
  name: 'Gemini Crew — Cap Reached',
  render: () => (
    <div className="cf">
      <GeminiCrewPanel callsToday={40} tokensToday={118400}
        lastCall={{ label: '1h ago', ok: true }} />
    </div>
  ),
};
export const GeminiLastCallFailed: Story = {
  name: 'Gemini Crew — Last Call Failed',
  render: () => (
    <div className="cf">
      <GeminiCrewPanel callsToday={9} tokensToday={26100}
        lastCall={{ label: '4m ago', ok: false, detail: '429 free-tier quota — stopped for this run, Cloudflare crew carried it.' }} />
    </div>
  ),
};
export const WorkerLineStory: Story = { name: 'Worker Line (Nine Workers)', render: () => <div className="cf"><WorkerLine /></div> };

export const PaceGovernorMorning: Story = {
  name: 'Pace Governor — Morning, BIP Slot Reserved',
  args: { pace: { publishedToday: 1, buffer: 0, allowance: 1, bip: 'reserved' } },
};
export const PaceGovernorBufferDraining: Story = {
  name: 'Pace Governor — Buffer Draining, Spaced',
  args: { pace: { publishedToday: 6, buffer: 5, allowance: 1, bip: 'reserved' } },
};
export const PaceGovernorCapReached: Story = {
  name: 'Pace Governor — 10/10 Cap Reached, Excess Buffered',
  args: { pace: { publishedToday: 10, buffer: 4, allowance: 0, bip: 'live' } },
};
