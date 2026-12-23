import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AdminDashboard } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Admin Dashboard',
  component: AdminDashboard,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Brian-only first screen: top strip (open, P0/P1, 48-hour breaches/at-risk, median first reply, median resolution), lanes Now/Next/Later/Watch/Needs Brian/Needs User with type, source, unique people, score breakdown, and 48-hour clock on every card, then source mix and timing stats.' } },
  },
} satisfies Meta<typeof AdminDashboard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstScreen: Story = {};
