import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { QuickNewTicket } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Quick New Ticket',
  component: QuickNewTicket,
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
    docs: { description: { component: 'Quick New Support Request modal: How Can We Help With The Hunt, role pills Seeker/Talent Hunter/Recruiter Partner, name, 8 ticket types, email preferred/no phone, subject, Normal/High suggested urgency (triage sets real severity), details, Submit Request. Public submit stays the one-thing-per-screen wizard.' } },
  },
} satisfies Meta<typeof QuickNewTicket>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HowCanWeHelp: Story = { args: { variant: 'public' } };
export const AdminVariant: Story = { args: { variant: 'admin' } };
