import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import StripeSection from '../../components/stripe/StripeSection.jsx';
import {
  SAMPLE_STRIPE_DATA, SAMPLE_STRIPE_EMPTY, SAMPLE_STRIPE_NOT_CONNECTED,
} from '../../components/stripe/stripeSection.js';
import { device } from '../blog-v2/viewports';

// Admin > Stripe (Brian, Dec 30 2026). Read-only Stripe section mock:
// 13 subsections, one at a time, sample data only (example.com),
// honest zero state shaped like the real Dec 30 numbers. Nothing
// here writes to Stripe; actions are refresh, filter, copy ID,
// CSV export and direct Dashboard links.
const meta = {
  title: 'Admin/Stripe',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Read-only Admin > Stripe section. Pick a subsection tab; sample data only — production shows API numbers, an em dash, or not-connected, never samples.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const SETTINGS = { defaultRangeDays: 30, pageSize: 25, staleAfterMinutes: 5, expiryWarningHours: 6 };
const shell = (props: React.ComponentProps<typeof StripeSection>) => (
  <div style={{ maxWidth: 1280, margin: '0 auto' }}>
    <h1 style={{ fontFamily: 'Georgia, serif', margin: '0 0 6px' }}>Stripe</h1>
    <p style={{ margin: '0 0 18px' }}>
      Money in, money out, and whether our records agree with Stripe. Read-only; sample data in Storybook.
    </p>
    <StripeSection onRefresh={() => {}} settings={SETTINGS} {...props} />
  </div>
);
const dark = (value: string) => ({
  parameters: device(value).parameters,
  globals: { ...device(value).globals, theme: 'dark' },
});
const at = (initialSection: React.ComponentProps<typeof StripeSection>['initialSection'],
  data = SAMPLE_STRIPE_DATA) => shell({ data, initialSection });

export const OverviewDesktop: Story = { name: 'Overview — Desktop', ...device('desktop1440'), render: () => at('overview') };
export const CheckoutSessions: Story = { name: 'Checkout Sessions', ...device('desktop1440'), render: () => at('sessions') };
export const Payments: Story = { ...device('desktop1440'), render: () => at('payments') };
export const Subscriptions: Story = { ...device('desktop1440'), render: () => at('subscriptions') };
export const Customers: Story = { ...device('desktop1440'), render: () => at('customers') };
export const ProductsAndLinks: Story = { name: 'Products, Prices & Payment Links', ...device('desktop1440'), render: () => at('products') };
export const Coupons: Story = { name: 'Coupons & Promotion Codes', ...device('desktop1440'), render: () => at('coupons') };
export const Invoices: Story = { ...device('desktop1440'), render: () => at('invoices') };
export const Payouts: Story = { ...device('desktop1440'), render: () => at('payouts') };
export const Disputes: Story = { name: 'Disputes & Refunds', ...device('desktop1440'), render: () => at('disputes') };
export const Events: Story = { name: 'Events & Webhooks', ...device('desktop1440'), render: () => at('events') };
export const Reconciliation: Story = { ...device('desktop1440'), render: () => at('reconciliation') };
export const Connection: Story = { name: 'Connection & Settings', ...device('desktop1440'), render: () => at('connection') };
export const OverviewIPad: Story = { name: 'Overview — iPad', ...device('ipad1180'), render: () => at('overview') };
export const OverviewPhone: Story = { name: 'Overview — Phone', ...device('phone390'), render: () => at('overview') };
export const SessionsPhone: Story = { name: 'Checkout Sessions — Phone', ...device('phone390'), render: () => at('sessions') };
export const DesktopDark: Story = { name: 'Overview — Desktop Dark', ...dark('desktop1440'), render: () => at('overview') };
export const PhoneDark: Story = { name: 'Overview — Phone Dark', ...dark('phone390'), render: () => at('overview') };
export const EmptyHonestZero: Story = {
  name: 'Empty — Honest Zero', ...device('desktop1440'),
  render: () => shell({ data: SAMPLE_STRIPE_EMPTY, state: 'empty' }),
};
export const NotConnected: Story = {
  name: 'Not Connected', ...device('desktop1440'),
  render: () => shell({ data: SAMPLE_STRIPE_NOT_CONNECTED, state: 'not-connected', initialSection: 'connection' }),
};
export const Loading: Story = { ...device('desktop1440'), render: () => shell({ data: null, state: 'loading' }) };
export const ErrorWithRetry: Story = {
  name: 'Error With Retry', ...device('desktop1440'),
  render: () => shell({
    data: { ...SAMPLE_STRIPE_NOT_CONNECTED, connected: true,
      error: { code: 'stripe_unavailable', message: 'Stripe did not answer in time (sample). Your numbers are unchanged.' } },
    state: 'error',
  }),
};
export const FirstSale: Story = { name: 'First Sale Done', ...device('desktop1440'), render: () => at('overview') };
export const PastDueAndDispute: Story = {
  name: 'Past Due And Dispute', ...device('desktop1440'),
  render: () => at('subscriptions'),
};
