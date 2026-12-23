import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { KnowledgeBase } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Knowledge Base',
  component: KnowledgeBase,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Trailhead Field Guides from the reference screenshots: 48-Hour Reply Clock, pay floors, verified pay bands, Recruiter Partner collaboration. Thesis line and footer per reference.' } },
  },
} satisfies Meta<typeof KnowledgeBase>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TrailheadFieldGuides: Story = {};
