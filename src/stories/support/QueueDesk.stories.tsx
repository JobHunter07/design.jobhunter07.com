import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { QueueDesk } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Queue Desk',
  component: QueueDesk,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Reference layout (Brian Gemini screenshots Dec 22, 2026): top nav with burnt-orange New Support Request, Support & Triage Desk / Active Role & Account Queue, left queue search + All/Open/Waiting/Resolved filters + ticket cards, right detail desk with verified pill, status dropdown, Reply SLA/Trail Area/Priority strip, conversation cards, Draft Response canned-insert chips, Resolve Ticket + Send Reply & Mark Waiting. Subline is support.jobhunter07.com per spec.' } },
  },
} satisfies Meta<typeof QueueDesk>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ActiveQueue: Story = {};
