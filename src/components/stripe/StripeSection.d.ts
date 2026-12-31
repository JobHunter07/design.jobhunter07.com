import type { ReactElement } from 'react';

export type StripeSubsection =
  | 'overview' | 'sessions' | 'payments' | 'subscriptions' | 'customers'
  | 'products' | 'coupons' | 'invoices' | 'payouts' | 'tax' | 'disputes'
  | 'events' | 'reconciliation' | 'connection';

/** Worker GET /admin/stripe bundle (contract.md). Money = minor units,
 *  times = epoch seconds. Kept loose: the Worker owns the exact shape. */
export interface StripeData {
  connected: boolean;
  livemode: boolean | null;
  account: { id: string; name: string } | null;
  fetchedAt: number;
  stale: boolean;
  error: { code: string; message: string } | null;
  overview: Record<string, unknown> | null;
  [key: string]: unknown;
}

export interface StripeSettings {
  defaultRangeDays?: number;
  pageSize?: number;
  staleAfterMinutes?: number;
  expiryWarningHours?: number;
  /** settings.stripe.admin.checkoutSuccessUrl — prefilled, editable
   *  success URL on Create Checkout Session. */
  checkoutSuccessUrl?: string;
}

/** settings stripe.admin.writes (contract-crud.md). Absent = all OFF. */
export interface StripeWriteGates {
  enabled?: boolean;
  catalog?: boolean;
  customers?: boolean;
  billing?: boolean;
  payments?: boolean;
  refunds?: boolean;
  disputes?: boolean;
  payouts?: boolean;
  webhooks?: boolean;
  destructive?: boolean;
  maxRefundCents?: number | null;
  maxPayoutCents?: number | null;
  typedConfirmationAboveCents?: number;
}

/** One write intent for POST /admin/stripe/mutate (Admin wires this).
 *  Money params are integer cents (<field>Cents). One idempotencyKey
 *  per intent, reused on retry. */
export interface StripeMutateIntent {
  resource: string;
  op: string;
  id?: string;
  params: Record<string, unknown>;
  confirmation?: { verb?: string; amountCents?: number };
  idempotencyKey: string;
}

/** Mutation result. `once` carries the webhook secret / checkout URL:
 *  shown once in the modal, never stored by the component. */
export interface StripeMutateResult {
  message: string;
  dashboardUrl?: string;
  id?: string;
  once?: { label: string; value: string };
}

/** Storybook/preview deep state: open a CRUD modal at a given step. */
export interface StripeInitialCrud {
  resource: string;
  op: string;
  row?: Record<string, unknown> | null;
  values?: Record<string, unknown>;
  step?: 'form' | 'preview' | 'confirm' | 'success' | 'error';
  typed?: { verb?: string; amount?: string };
  result?: StripeMutateResult;
  error?: { code: string; message: string };
}

export interface StripeSectionProps {
  data?: StripeData | null;
  state?: 'ready' | 'loading' | 'error' | 'not-connected' | 'empty';
  initialSection?: StripeSubsection;
  onRefresh?: () => void;
  onSectionChange?: (section: StripeSubsection) => void;
  settings?: StripeSettings;
  writeGates?: StripeWriteGates;
  onMutate?: (intent: StripeMutateIntent) => Promise<StripeMutateResult>;
  /** Sample-data local-state CRUD (Storybook/preview only). */
  simulate?: boolean;
  initialCrud?: StripeInitialCrud | null;
}

declare const StripeSection: (props: StripeSectionProps) => ReactElement;
export default StripeSection;
