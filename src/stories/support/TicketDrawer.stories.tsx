import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketDrawer } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Ticket Drawer',
  component: TicketDrawer,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Admin triage drawer over the lanes: lane pills, score/affected/clock boxes, segmented score (people 40, velocity 15, age 15, journey 15, quick win 10, confidence 5), notes, admin reply with toast. Ticket #1 sample, Benjamin first name only.' } },
  },
} satisfies Meta<typeof TicketDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TicketOneDrawer: Story = {};
