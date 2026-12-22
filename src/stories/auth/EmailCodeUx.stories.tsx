import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { EmailCodeCard } from '../../components/auth/EmailCodeCard';

const meta = {
  title: 'Auth/Email Code UX',
  component: EmailCodeCard,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Clarity Dec 22 fix #3. Google first and marked Fastest (Google sign-in completed cleanly in recordings, the email code looped). The code step shows a live expiry countdown and a resend countdown, so nobody guesses. Expired, wrong code and too many tries each get their own copy and next step. Same card on Hunt and Bounty.' } },
  },
} satisfies Meta<typeof EmailCodeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GoogleFirstHunt: Story = { args: { variant: 'hunt', state: 'google-first' } };
export const GoogleFirstBounty: Story = { args: { variant: 'bounty', state: 'google-first' } };
export const CodeSentWithCountdowns: Story = { args: { variant: 'hunt', state: 'code-sent', expiresInSeconds: 512, resendInSeconds: 42 } };
export const ResendAvailable: Story = { args: { variant: 'bounty', state: 'resend-available', expiresInSeconds: 431, resendInSeconds: 0 } };
export const ExpiredCode: Story = { args: { variant: 'bounty', state: 'expired', expiresInSeconds: 0, resendInSeconds: 0 } };
export const WrongCode: Story = { args: { variant: 'hunt', state: 'wrong-code', expiresInSeconds: 388, resendInSeconds: 18 } };
export const TooManyTries: Story = { args: { variant: 'bounty', state: 'too-many-tries', expiresInSeconds: 300, resendInSeconds: 60 } };
