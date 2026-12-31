import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import StripeSection from '../../components/stripe/StripeSection.jsx';
import {
  SAMPLE_STRIPE_DATA, SAMPLE_STRIPE_EMPTY, SAMPLE_STRIPE_NOT_CONNECTED,
  SAMPLE_WRITE_GATES_ON, DEFAULT_WRITE_GATES,
} from '../../components/stripe/stripeSection.js';
import { device } from '../blog-v2/viewports';

// Admin > Stripe (Brian, Dec 30 2026). CRUD v2: 14 subsections,
// one at a time, sample data only (example.com), simulated
// local-state CRUD (simulate) — nothing here writes to live Stripe.
// Write gates default OFF in production settings; CRUD stories pass
// SAMPLE_WRITE_GATES_ON so every form/preview/confirm can be
// reviewed, and WriteGatesOff shows the honest default state.
const meta = {
  title: 'Admin/Stripe',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Admin > Stripe section with gated CRUD. Pick a subsection tab; sample data with simulated writes only — production shows API numbers, an em dash, or not-connected, never samples, and writes stay off until settings gates flip.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const SETTINGS = { defaultRangeDays: 30, pageSize: 25, staleAfterMinutes: 5, expiryWarningHours: 6 };
const shell = (props: React.ComponentProps<typeof StripeSection>) => (
  <div style={{ maxWidth: 1280, margin: '0 auto' }}>
    <h1 style={{ fontFamily: 'Georgia, serif', margin: '0 0 6px' }}>Stripe</h1>
    <p style={{ margin: '0 0 18px' }}>
      Money in, money out, and whether our records agree with Stripe. Sample data with simulated CRUD in Storybook.
    </p>
    <StripeSection onRefresh={() => {}} settings={SETTINGS}
      writeGates={SAMPLE_WRITE_GATES_ON} simulate {...props} />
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
  render: () => shell({ data: SAMPLE_STRIPE_EMPTY, state: 'empty', writeGates: DEFAULT_WRITE_GATES, simulate: false }),
};
export const NotConnected: Story = {
  name: 'Not Connected', ...device('desktop1440'),
  render: () => shell({ data: SAMPLE_STRIPE_NOT_CONNECTED, state: 'not-connected', initialSection: 'connection', writeGates: DEFAULT_WRITE_GATES, simulate: false }),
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

/* ---- CRUD v2 stories: simulated local-state writes, gates on ---- */
const row = (rows: Array<Record<string, unknown>>, id: string) =>
  rows.find((r) => r.id === id);
const crud = (
  initialSection: React.ComponentProps<typeof StripeSection>['initialSection'],
  initialCrud: React.ComponentProps<typeof StripeSection>['initialCrud'],
  extra: Partial<React.ComponentProps<typeof StripeSection>> = {},
) => shell({ data: SAMPLE_STRIPE_DATA, initialSection, initialCrud, ...extra });

export const ProductsCrudDesktop: Story = {
  name: 'Products CRUD — Desktop', ...device('desktop1440'), render: () => at('products'),
};
export const CreateProductForm: Story = {
  name: 'Create Product — Form', ...device('desktop1440'),
  render: () => crud('products', { resource: 'products', op: 'create',
    values: { name: 'Founding Member — Cohort 2 (sample)', active: true } }),
};
export const EditCustomerPreview: Story = {
  name: 'Edit Customer — Change Preview', ...device('desktop1440'),
  render: () => crud('customers', { resource: 'customers', op: 'update',
    row: row(SAMPLE_STRIPE_DATA.customers, 'cus_sample_01'), step: 'preview',
    values: { name: 'Jane Example-Updated', email: 'jane@example.com',
      description: 'Founding Member (sample)' } }),
};
export const DeleteCustomerTypedConfirm: Story = {
  name: 'Delete Customer — Typed Confirm', ...device('desktop1440'),
  render: () => crud('customers', { resource: 'customers', op: 'delete',
    row: row(SAMPLE_STRIPE_DATA.customers, 'cus_sample_03'), step: 'confirm',
    typed: { verb: 'DEL' } }),
};
export const RefundTypedAmount: Story = {
  name: 'Refund — Typed Verb And Amount', ...device('desktop1440'),
  render: () => crud('payments', { resource: 'refunds', op: 'create',
    row: row(SAMPLE_STRIPE_DATA.payments, 'pi_sample_01'), step: 'confirm',
    values: { amount: '50.00', reason: 'requested_by_customer' },
    typed: { verb: 'REFUND', amount: '50.00' } }),
};
export const WriteGatesOff: Story = {
  name: 'Write Gates Off — Honest Default', ...device('desktop1440'),
  render: () => shell({ data: SAMPLE_STRIPE_DATA, initialSection: 'products',
    writeGates: DEFAULT_WRITE_GATES, simulate: false }),
};
export const CrudSuccess: Story = {
  name: 'CRUD Success', ...device('desktop1440'),
  render: () => crud('products', { resource: 'products', op: 'create', step: 'success',
    result: { message: 'Product created (simulated).',
      dashboardUrl: 'https://dashboard.stripe.com/products' } }),
};
export const CrudError: Story = {
  name: 'CRUD Error — Rate Limited', ...device('desktop1440'),
  render: () => crud('payments', { resource: 'refunds', op: 'create',
    row: row(SAMPLE_STRIPE_DATA.payments, 'pi_sample_01'), step: 'error',
    values: { amount: '50.00', reason: 'requested_by_customer' },
    error: { code: 'rate_limited',
      message: 'Stripe rate-limited the request (sample). Nothing was changed and nothing was auto-retried with a new key.' } }),
};
export const WebhookSecretOnce: Story = {
  name: 'Webhook Secret — Shown Once', ...device('desktop1440'),
  render: () => crud('events', { resource: 'webhookEndpoints', op: 'create', step: 'success',
    result: { message: 'Webhook endpoint created (simulated).',
      dashboardUrl: 'https://dashboard.stripe.com/webhooks',
      once: { label: 'Signing Secret — Shown Once, Never Stored',
        value: 'whsec_sample_once_only_not_a_real_secret' } } }),
};
export const CheckoutUrlOnce: Story = {
  name: 'Checkout URL — Shown Once', ...device('desktop1440'),
  render: () => crud('sessions', { resource: 'checkoutSessions', op: 'create', step: 'success',
    result: { message: 'Checkout session created (simulated).',
      dashboardUrl: 'https://dashboard.stripe.com/payments',
      once: { label: 'Checkout URL — Shown Once, Never Stored',
        value: 'https://checkout.stripe.com/sample-session-url' } } }),
};
export const CouponsCrud: Story = {
  name: 'Coupons CRUD — Desktop', ...device('desktop1440'), render: () => at('coupons'),
};
export const CreateCouponForm: Story = {
  name: 'Create Coupon — Form', ...device('ipad1180'),
  render: () => crud('coupons', { resource: 'coupons', op: 'create',
    values: { name: 'Founding launch 10% (sample)', percentOff: '10', duration: 'once' } }),
};
export const SubscriptionsCrudIPad: Story = {
  name: 'Subscriptions CRUD — iPad', ...device('ipad1180'), render: () => at('subscriptions'),
};
export const CancelSubscriptionConfirm: Story = {
  name: 'Cancel Subscription — Typed Confirm', ...device('ipad1180'),
  render: () => crud('subscriptions', { resource: 'subscriptions', op: 'cancelNow',
    row: row(SAMPLE_STRIPE_DATA.subscriptions, 'sub_sample_03'), step: 'confirm',
    typed: { verb: 'CANCEL' } }),
};
export const InvoicesCrudPhone: Story = {
  name: 'Invoices CRUD — Phone', ...device('phone390'), render: () => at('invoices'),
};
export const PayInvoiceConfirmPhone: Story = {
  name: 'Pay Invoice — Phone Confirm', ...device('phone390'),
  render: () => crud('invoices', { resource: 'invoices', op: 'pay',
    row: row(SAMPLE_STRIPE_DATA.invoices, 'in_sample_02'), step: 'confirm',
    typed: { verb: 'PAY', amount: '' } }),
};
export const TaxAndShippingRates: Story = {
  name: 'Tax & Shipping Rates', ...device('desktop1440'), render: () => at('tax'),
};
export const TaxShippingDark: Story = {
  name: 'Tax & Shipping — Desktop Dark', ...dark('desktop1440'), render: () => at('tax'),
};
export const PayoutsCrud: Story = {
  name: 'Payouts CRUD — Desktop', ...device('desktop1440'), render: () => at('payouts'),
};
export const CreatePayoutConfirm: Story = {
  name: 'Create Payout — Typed Amount', ...device('desktop1440'),
  render: () => crud('payouts', { resource: 'payouts', op: 'create', step: 'confirm',
    values: { amount: '128.25' }, typed: { verb: 'PAYOUT', amount: '128.25' } }),
};
export const DisputeEvidenceForm: Story = {
  name: 'Dispute Evidence — Form', ...device('desktop1440'),
  render: () => crud('disputes', { resource: 'disputes', op: 'submitEvidence',
    row: row(SAMPLE_STRIPE_DATA.disputes, 'dp_sample_01'),
    values: { evidence: 'Customer signed up Dec 9 and used the service (sample).' } }),
};
export const CustomersCrudPhoneDark: Story = {
  name: 'Customers CRUD — Phone Dark', ...dark('phone390'), render: () => at('customers'),
};
export const ConnectionGates: Story = {
  name: 'Connection — Write Gates', ...device('desktop1440'), render: () => at('connection'),
};
export const EventsWebhooksCrud: Story = {
  name: 'Events & Webhooks CRUD', ...device('desktop1440'), render: () => at('events'),
};

/* ---- Dec 31 gaps: coupon repeating, PI/charge actions, checkout
   success URL, multi-item subscription edit (simulated only) ---- */
export const CreateCouponRepeating: Story = {
  name: 'Create Coupon Repeating — Months Field', ...device('desktop1440'),
  render: () => crud('coupons', { resource: 'coupons', op: 'create',
    values: { name: 'Founding launch 10% (sample)', percentOff: '10',
      duration: 'repeating', durationInMonths: '3' } }),
};
export const CreateCouponRepeatingIPad: Story = {
  name: 'Create Coupon Repeating — iPad', ...device('ipad1180'),
  render: () => crud('coupons', { resource: 'coupons', op: 'create',
    values: { name: 'Founding launch 10% (sample)', percentOff: '10',
      duration: 'repeating', durationInMonths: '' } }),
};
export const PaymentsRowActions: Story = {
  name: 'Payments Row Actions — Capture Confirm Cancel', ...device('desktop1440'),
  render: () => at('payments'),
};
export const CapturePaymentTypedConfirm: Story = {
  name: 'Capture Payment — Typed Verb And Amount', ...device('desktop1440'),
  render: () => crud('payments', { resource: 'paymentIntents', op: 'capture',
    row: row(SAMPLE_STRIPE_DATA.payments, 'pi_sample_05'), step: 'confirm',
    typed: { verb: 'CAPTURE', amount: '50.00' } }),
};
export const ConfirmPaymentForm: Story = {
  name: 'Confirm Payment — Saved Method Form', ...device('ipad1180'),
  render: () => crud('payments', { resource: 'paymentIntents', op: 'confirm',
    row: row(SAMPLE_STRIPE_DATA.payments, 'pi_sample_06'),
    values: { paymentMethodId: 'pm_sample_01' } }),
};
export const CancelPaymentPlainConfirm: Story = {
  name: 'Cancel Payment — Plain Confirm', ...device('phone390'),
  render: () => crud('payments', { resource: 'paymentIntents', op: 'cancel',
    row: row(SAMPLE_STRIPE_DATA.payments, 'pi_sample_06'), step: 'confirm' }),
};
export const CaptureChargeTypedConfirm: Story = {
  name: 'Capture Charge — Typed Verb And Amount', ...device('desktop1440'),
  render: () => crud('payments', { resource: 'charges', op: 'capture',
    row: row(SAMPLE_STRIPE_DATA.payments, 'ch_sample_01'), step: 'confirm',
    typed: { verb: 'CAPTURE', amount: '7.00' } }),
};
export const CreateCheckoutSuccessUrl: Story = {
  name: 'Create Checkout Session — Success URL', ...device('desktop1440'),
  render: () => crud('sessions', { resource: 'checkoutSessions', op: 'create',
    values: { priceId: 'price_sample_01', mode: 'subscription',
      customerEmail: 'jane@example.com',
      successUrl: 'https://bounty.jobhunter07.com/' } }),
};
export const CreateCheckoutSuccessUrlPhoneDark: Story = {
  name: 'Create Checkout Session — Phone Dark', ...dark('phone390'),
  render: () => crud('sessions', { resource: 'checkoutSessions', op: 'create',
    values: { priceId: 'price_sample_01', mode: 'subscription',
      successUrl: 'https://bounty.jobhunter07.com/' } }),
};
export const EditSubscriptionMultiItem: Story = {
  name: 'Edit Subscription — Multi-Item', ...device('ipad1180'),
  render: () => crud('subscriptions', { resource: 'subscriptions', op: 'update',
    row: row(SAMPLE_STRIPE_DATA.subscriptions, 'sub_sample_01') }),
};
export const EditSubscriptionMultiItemPhoneDark: Story = {
  name: 'Edit Subscription Multi-Item — Phone Dark', ...dark('phone390'),
  render: () => crud('subscriptions', { resource: 'subscriptions', op: 'update',
    row: row(SAMPLE_STRIPE_DATA.subscriptions, 'sub_sample_01'),
    values: { items: [
      { id: 'si_sample_01', priceId: 'price_sample_01', quantity: 2 },
      { id: 'si_sample_02', priceId: 'price_sample_02', quantity: 1 },
      { priceId: '', quantity: 1 }] } }),
};
export const EditSubscriptionMultiItemPreview: Story = {
  name: 'Edit Subscription Multi-Item — Preview', ...device('desktop1440'),
  render: () => crud('subscriptions', { resource: 'subscriptions', op: 'update',
    row: row(SAMPLE_STRIPE_DATA.subscriptions, 'sub_sample_01'), step: 'preview',
    values: { items: [
      { id: 'si_sample_01', priceId: 'price_sample_01', quantity: 2 },
      { id: 'si_sample_02', priceId: 'price_sample_02', quantity: 1, deleted: true }] } }),
};
