import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketDetail } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Ticket Detail',
  component: TicketDetail,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Ticket #1 detail: source and timing table (channel, reporter, received/triaged/first reply/notified, ET), triage score breakdown with band, bot tags and claim lease. Benjamin, first name only, no email or PII.' } },
  },
} satisfies Meta<typeof TicketDetail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TicketOne: Story = {};
