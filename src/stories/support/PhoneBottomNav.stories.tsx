import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PhoneBottomNav } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Phone Bottom Nav',
  component: PhoneBottomNav,
  argTypes: {
    palette: { control: 'select', options: ['gemini', 'neutral', 'sage', 'cream', 'contrast'] },
    mode: { control: 'radio', options: ['light', 'dark'] },
    radius: { control: { type: 'range', min: 0, max: 28, step: 2 } },
    density: { control: 'radio', options: ['comfortable', 'compact'] },
    font: { control: 'select', options: ['serif-sans', 'sans', 'serif'] },
  },
  args: { palette: 'neutral', mode: 'light', radius: 20, density: 'comfortable', font: 'serif-sans' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Phone bottom nav from the neutral-first variant: Guides, New Request, Track, Account over the reporter tracking card. Neutral canvas, warm charcoal dark mode.' } },
  },
} satisfies Meta<typeof PhoneBottomNav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NeutralLight: Story = {};
export const NeutralDark: Story = { args: { palette: 'neutral', mode: 'dark' } };
