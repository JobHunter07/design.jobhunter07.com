import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SubmitWizard } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Pipeline/Submit Wizard',
  component: SubmitWizard,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Brian go-ahead Dec 22, 2026, mock first. Public submit wizard, one thing per screen, ADD-friendly: Who Are You (email preferred, LinkedIn/X/Slack options, no phone ever), 8 ticket types, What Happened, Tell Us Once, Track It Live. Steps are clickable in the story.' } },
  },
} satisfies Meta<typeof SubmitWizard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WhoAreYou: Story = { args: { step: 'who' } };
export const WhatKindOfRequest: Story = { args: { step: 'type' } };
export const WhatHappened: Story = { args: { step: 'what' } };
export const TellUsOnce: Story = { args: { step: 'tell-once' } };
export const TrackItLive: Story = { args: { step: 'done' } };
