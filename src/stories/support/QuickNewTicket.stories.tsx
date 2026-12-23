import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { QuickNewTicket } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Quick New Ticket',
  component: QuickNewTicket,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Admin/quick variant of the reference New Ticket modal: How Can We Help With The Hunt, role pills Seeker/Talent Hunter/Recruiter Partner, name, 8 ticket types, email preferred/no phone, subject, Normal/High suggested urgency (triage sets real severity), details, Submit Ticket. Public submit stays the one-thing-per-screen wizard.' } },
  },
} satisfies Meta<typeof QuickNewTicket>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HowCanWeHelp: Story = {};
