import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AvailabilityAffordance } from '../../components/auth/AvailabilityAffordance';

const meta = {
  title: 'Hunt/Availability Affordance',
  component: AvailabilityAffordance,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Clarity Dec 22 fix #4. Right after Hunt sign-in, Availability not set was a dead click. Now the whole strip and its button open the setting flow inline: pick when you can start, one tap sets it and checks you in. The set and paused states keep the one-tap check-in.' } },
  },
} satisfies Meta<typeof AvailabilityAffordance>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NotSetActionable: Story = { args: { state: 'not-set' } };
export const ChoosingInline: Story = { args: { state: 'choosing' } };
export const SetAndOpen: Story = { args: { state: 'set', status: 'Available now' } };
export const PausedWindowClosed: Story = { args: { state: 'paused' } };
