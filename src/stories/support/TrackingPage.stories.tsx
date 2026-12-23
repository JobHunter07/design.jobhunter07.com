import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TrackingPage } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Tracking Page',
  component: TrackingPage,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Reporter tracking page: status timeline, human replies, and timing in the open (received, first reply, resolved). Resolved state shows the 14-day reopen window with one-tap reopen. Sample is Ticket #1, Benjamin, first name only, LinkedIn DM.' } },
  },
} satisfies Meta<typeof TrackingPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WorkingOnIt: Story = { args: { state: 'working' } };
export const ResolvedReopenWindow: Story = { args: { state: 'resolved' } };
