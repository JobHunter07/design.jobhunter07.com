import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { KnowledgeBase } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Knowledge Base',
  component: KnowledgeBase,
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
    docs: { description: { component: 'Trailhead Field Guides from the reference screenshots: 48-Hour Reply Clock, pay floors, verified pay bands, Recruiter Partner collaboration. Thesis line and footer per reference.' } },
  },
} satisfies Meta<typeof KnowledgeBase>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TrailheadFieldGuides: Story = {};
