import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketSettings } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Settings',
  component: TicketSettings,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Every rule configurable with approved baseline defaults: triage weights, score bands, WIP limits and pull mix, escalation at 5/10/25 unique people, clocks and 14-day reopen, bot autonomy, routing by type, notifications. Versioned and audited; tickets keep the rules they were triaged under.' } },
  },
} satisfies Meta<typeof TicketSettings>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllRulesConfigurable: Story = {};
