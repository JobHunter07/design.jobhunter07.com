import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { CrewPanels, WorkerLine } from '../../../components/admin/content-factory/ContentFactory';

const meta = {
  title: 'Admin/Content Factory/Crew',
  component: CrewPanels,
  parameters: { layout: 'padded', docs: { description: { component:
    'Existing twin crews: Muse cron crew (release train owner) and Cloudflare Workers AI crew (backup publisher), same board, same gates. The nine workers — Researcher, Writer, Editor, SEO, Approver, Publisher, Post Editor, Follow-Upper, Lessons Learned — each open a live console.' } } },
} satisfies Meta<typeof CrewPanels>;
export default meta;
type Story = StoryObj<typeof meta>;
export const TwinCrews: Story = {};
export const NeuronGuardNearCap: Story = { args: { neuronPct: 92 } };
export const WorkerLineStory: Story = { name: 'Worker Line (Nine Workers)', render: () => <div className="cf"><WorkerLine /></div> };
