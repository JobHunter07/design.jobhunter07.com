import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { EmailPasswordCard } from '../../components/auth/EmailPasswordCard';

const meta = {
  title: 'Auth/Email Password',
  component: EmailPasswordCard,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Brian Dec 22, 2026: replace the sign-in code with email + password, keep Google (every code send burns a Resend credit). Google first, Fastest. Confirm password on create, show/hide toggle, confirmation email once on sign up, forgot-password by recovery code. Same card Hunt and Bounty.' } },
  },
} satisfies Meta<typeof EmailPasswordCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SignInBounty: Story = { args: { variant: 'bounty', state: 'sign-in' } };
export const SignInHunt: Story = { args: { variant: 'hunt', state: 'sign-in' } };
export const CreateAccount: Story = { args: { variant: 'bounty', state: 'create' } };
export const ConfirmEmail: Story = { args: { variant: 'hunt', state: 'confirm-email' } };
export const WrongPassword: Story = { args: { variant: 'bounty', state: 'wrong-password' } };
export const ForgotPassword: Story = { args: { variant: 'hunt', state: 'forgot' } };
export const ResetWithCode: Story = { args: { variant: 'bounty', state: 'reset-code' } };
