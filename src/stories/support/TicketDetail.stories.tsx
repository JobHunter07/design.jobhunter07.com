import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketDetail } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Detail',
  component: TicketDetail,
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
    docs: { description: { component: 'Ticket #1 detail: source and timing table (channel, reporter, received/triaged/first reply/notified, ET), triage score breakdown with band, bot tags and claim lease. Benjamin, first name only, no email or PII.' } },
  },
} satisfies Meta<typeof TicketDetail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TicketOne: Story = {};
export const NeutralDarkDetail: Story = { args: { palette: 'neutral', mode: 'dark' } };
