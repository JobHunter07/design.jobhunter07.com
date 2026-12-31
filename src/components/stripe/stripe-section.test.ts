import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  SUBSECTIONS, SAMPLE_STRIPE_DATA, SAMPLE_STRIPE_EMPTY, SAMPLE_STRIPE_NOT_CONNECTED,
  formatMoney, formatWhenET, funnel, filterSessions, toCsv, statusLabel,
} from './stripeSection.js';

describe('stripeSection pure logic', () => {
  it('formats money from minor units, em dash for missing', () => {
    expect(formatMoney(5000, 'usd')).toBe('$50.00');
    expect(formatMoney(0, 'usd')).toBe('$0.00');
    expect(formatMoney(-1234, 'usd')).toBe('-$12.34');
    expect(formatMoney(null, 'usd')).toBe('—');
    expect(formatMoney(undefined)).toBe('—');
  });
  it('formats epoch seconds in Eastern Time, em dash for missing', () => {
    // 2026-12-30T15:00:00Z = 10:00 AM EST
    expect(formatWhenET(1798642800)).toContain('Dec 30, 2026');
    expect(formatWhenET(1798642800)).toContain('10:00');
    expect(formatWhenET(null)).toBe('—');
    expect(formatWhenET(0)).toBe('—');
  });
  it('computes funnel conversion honestly at zero', () => {
    expect(funnel({ opened: 19, complete: 0, paid: 0 })).toEqual(
      { opened: 19, complete: 0, paid: 0, conversionPct: 0, completePct: 0 });
    expect(funnel({ opened: 20, complete: 10, paid: 5 }).conversionPct).toBe(25);
    expect(funnel(null).opened).toBe(0);
    expect(funnel({ opened: 0, complete: 0, paid: 0 }).conversionPct).toBe(0);
  });
  it('filters sessions by status, payment status and search', () => {
    const rows = SAMPLE_STRIPE_DATA.sessions;
    expect(filterSessions(rows, { status: 'open' }).every((r: {status:string}) => r.status === 'open')).toBe(true);
    expect(filterSessions(rows, { paymentStatus: 'paid' }).length).toBeGreaterThan(0);
    expect(filterSessions(rows, { search: 'example.com' }).length).toBe(rows.length);
    expect(filterSessions(rows, { search: 'no-such-person' })).toEqual([]);
    expect(filterSessions(null, {})).toEqual([]);
  });
  it('builds CSV with quoting and header', () => {
    const csv = toCsv([{ id: 'cs_1', note: 'a,"b"' }], ['id', 'note']);
    expect(csv).toBe('id,note\ncs_1,"a,""b"""');
    expect(toCsv([], ['id'])).toBe('id');
  });
  it('lists all 13 subsections in contract order', () => {
    expect(SUBSECTIONS.map((s: {id:string}) => s.id)).toEqual([
      'overview', 'sessions', 'payments', 'subscriptions', 'customers',
      'products', 'coupons', 'invoices', 'payouts', 'disputes', 'events',
      'reconciliation', 'connection',
    ]);
  });
  it('sample data is clearly sample: example.com only, required cases present', () => {
    const blob = JSON.stringify(SAMPLE_STRIPE_DATA);
    const emails = blob.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [];
    expect(emails.length).toBeGreaterThan(0);
    expect(emails.every((e: string) => e.endsWith('@example.com'))).toBe(true);
    expect(SAMPLE_STRIPE_DATA.sessions.some((s: {status:string}) => s.status === 'open')).toBe(true);
    expect(SAMPLE_STRIPE_DATA.subscriptions.some((s: {status:string}) => s.status === 'past_due')).toBe(true);
    expect(SAMPLE_STRIPE_DATA.disputes.length).toBeGreaterThan(0);
    expect(SAMPLE_STRIPE_DATA.overview.firstSale.done).toBe(true);
  });
  it('honest zero + not-connected samples match the real Dec 30 shape', () => {
    expect(SAMPLE_STRIPE_EMPTY.overview.gross).toBe(0);
    expect(SAMPLE_STRIPE_EMPTY.overview.payments.succeeded).toBe(0);
    expect(SAMPLE_STRIPE_EMPTY.overview.funnel.opened).toBeGreaterThan(0);
    expect(SAMPLE_STRIPE_EMPTY.overview.funnel.paid).toBe(0);
    expect(SAMPLE_STRIPE_EMPTY.overview.firstSale.done).toBe(false);
    expect(SAMPLE_STRIPE_NOT_CONNECTED.connected).toBe(false);
    expect(SAMPLE_STRIPE_NOT_CONNECTED.connection.secretPresent).toBe(false);
  });
  it('humanizes statuses', () => {
    expect(statusLabel('past_due')).toBe('Past Due');
    expect(statusLabel('no_payment_required')).toBe('No Payment Required');
    expect(statusLabel(null)).toBe('—');
  });
  it('trio carries no cut-term wording and no icon ligatures', () => {
    for (const f of ['./StripeSection.jsx', './stripeSection.js', './stripe-section.css']) {
      const src = readFileSync(new URL(f, import.meta.url), 'utf8');
      expect(src.toLowerCase()).not.toContain('co' + 'in');
      expect(src).not.toContain('className="ms');
      expect(src).not.toMatch(/>payments<|>receipt_long<|>attach_money</);
    }
  });
});
