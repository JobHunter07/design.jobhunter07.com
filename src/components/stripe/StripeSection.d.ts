import type { ReactElement } from 'react';

export type StripeSubsection =
  | 'overview' | 'sessions' | 'payments' | 'subscriptions' | 'customers'
  | 'products' | 'coupons' | 'invoices' | 'payouts' | 'disputes' | 'events'
  | 'reconciliation' | 'connection';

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
}

export interface StripeSectionProps {
  data?: StripeData | null;
  state?: 'ready' | 'loading' | 'error' | 'not-connected' | 'empty';
  initialSection?: StripeSubsection;
  onRefresh?: () => void;
  onSectionChange?: (section: StripeSubsection) => void;
  settings?: StripeSettings;
}

declare const StripeSection: (props: StripeSectionProps) => ReactElement;
export default StripeSection;
