import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketDrawer } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Drawer',
  component: TicketDrawer,
  argTypes: {
    palette: { control: 'select', options: ['gemini', 'neutral', 'sage', 'cream', 'contrast'] },
    mode: { control: 'radio', options: ['light', 'dark'] },
    radius: { control: { type: 'range', min: 0, max: 28, step: 2 } },
    density: { control: 'radio', options: ['comfortable', 'compact'] },
    font: { control: 'select', options: ['serif-sans', 'sans', 'serif'] },
  },
  args: { palette: 'gemini', mode: 'light', radius: 20, density: 'comfortable', font: 'serif-sans' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Admin triage drawer over the lanes: lane pills, score/affected/clock boxes, segmented score (people 40, velocity 15, age 15, journey 15, quick win 10, confidence 5), notes, admin reply with toast. Ticket #1 sample, Benjamin first name only.' } },
  },
} satisfies Meta<typeof TicketDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TicketOneDrawer: Story = {};
