import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  SUBSECTIONS, SAMPLE_STRIPE_DATA, SAMPLE_STRIPE_EMPTY, SAMPLE_STRIPE_NOT_CONNECTED,
  formatMoney, formatWhenET, funnel, filterSessions, toCsv, statusLabel,
  CRUD_OPS, API_NO_DELETE, DEFAULT_WRITE_GATES, SAMPLE_WRITE_GATES_ON,
  gateAllows, validateCrudForm, changePreview, confirmationMatches,
  applySimulatedCrud, opsFor, visibleFields, paymentActionsFor,
  defaultValues, paramsFromValues, DEFAULT_SETTINGS, findOp,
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
  it('lists all 14 subsections in contract order (tax & shipping added)', () => {
    expect(SUBSECTIONS.map((s: {id:string}) => s.id)).toEqual([
      'overview', 'sessions', 'payments', 'subscriptions', 'customers',
      'products', 'coupons', 'invoices', 'payouts', 'tax', 'disputes',
      'events', 'reconciliation', 'connection',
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
  it('ops catalog covers every contract-crud resource and tier', () => {
    const resources = Object.keys(CRUD_OPS);
    for (const r of ['products', 'prices', 'paymentLinks', 'coupons',
      'promotionCodes', 'customers', 'subscriptions', 'invoices',
      'checkoutSessions', 'paymentIntents', 'charges', 'refunds',
      'disputes', 'payouts', 'webhookEndpoints', 'taxRates',
      'shippingRates', 'billingPortal']) {
      expect(resources, r).toContain(r);
      expect(CRUD_OPS[r].length, r).toBeGreaterThan(0);
      for (const o of CRUD_OPS[r]) {
        expect(o.resource).toBe(r);
        expect(o.tier).toBeGreaterThanOrEqual(1);
        expect(o.tier).toBeLessThanOrEqual(4);
        expect(o.label.length).toBeGreaterThan(0);
        expect(Array.isArray(o.fields)).toBe(true);
      }
    }
    // spot-check contract tiers
    const tier = (r: string, op: string) =>
      CRUD_OPS[r].find((o: {op:string}) => o.op === op).tier;
    expect(tier('customers', 'delete')).toBe(4);
    expect(tier('refunds', 'create')).toBe(3);
    expect(tier('payouts', 'create')).toBe(4);
    expect(tier('webhookEndpoints', 'create')).toBe(4);
    expect(tier('products', 'create')).toBe(1);
    expect(tier('invoices', 'pay')).toBe(3);
    expect(tier('disputes', 'close')).toBe(4);
  });
  it('API-impossible actions are named, never offered as ops', () => {
    expect(opsFor('prices').some((o: {op:string}) => o.op === 'delete')).toBe(false);
    expect(opsFor('paymentLinks').some((o: {op:string}) => o.op === 'delete')).toBe(false);
    expect(opsFor('promotionCodes').some((o: {op:string}) => o.op === 'delete')).toBe(false);
    expect(opsFor('charges').some((o: {op:string}) => o.op === 'create')).toBe(false);
    expect(opsFor('disputes').some((o: {op:string}) => o.op === 'create')).toBe(false);
    expect(opsFor('payouts').some((o: {op:string}) => o.op === 'reverse')).toBe(false);
    for (const r of ['prices', 'paymentLinks', 'promotionCodes', 'charges',
      'disputes', 'payouts', 'overview', 'events']) {
      expect(API_NO_DELETE[r], r).toMatch(/cannot|read-only|deprecated/i);
    }
  });
  it('write gates default OFF and gateAllows names the reason', () => {
    expect(DEFAULT_WRITE_GATES.enabled).toBe(false);
    const del = opsFor('customers').find((o: {op:string}) => o.op === 'delete');
    expect(gateAllows(undefined, del).allowed).toBe(false);
    expect(gateAllows(DEFAULT_WRITE_GATES, del).reason).toMatch(/off/i);
    expect(gateAllows(SAMPLE_WRITE_GATES_ON, del).allowed).toBe(true);
    const noDestructive = { ...SAMPLE_WRITE_GATES_ON, destructive: false };
    expect(gateAllows(noDestructive, del).allowed).toBe(false);
    expect(gateAllows(noDestructive, del).reason).toMatch(/destructive/i);
    const create = opsFor('products').find((o: {op:string}) => o.op === 'create');
    expect(gateAllows({ ...SAMPLE_WRITE_GATES_ON, catalog: false }, create).allowed).toBe(false);
    expect(gateAllows(SAMPLE_WRITE_GATES_ON, create).allowed).toBe(true);
  });
  it('validates forms: required, email, money, percent', () => {
    const create = opsFor('customers').find((o: {op:string}) => o.op === 'create');
    expect(validateCrudForm(create, {})).toHaveProperty('email');
    expect(validateCrudForm(create, { email: 'not-an-email' })).toHaveProperty('email');
    expect(validateCrudForm(create, { email: 'a@example.com' })).toEqual({});
    const refund = opsFor('refunds').find((o: {op:string}) => o.op === 'create');
    expect(validateCrudForm(refund, { amount: '0' })).toHaveProperty('amount');
    expect(validateCrudForm(refund, { amount: '-5' })).toHaveProperty('amount');
    expect(validateCrudForm(refund, { amount: '12.50' })).toEqual({});
    const coupon = opsFor('coupons').find((o: {op:string}) => o.op === 'create');
    expect(validateCrudForm(coupon, { percentOff: '150' })).toHaveProperty('percentOff');
  });
  it('change preview shows before/after, money in dollars', () => {
    const edit = opsFor('customers').find((o: {op:string}) => o.op === 'update');
    const rows = changePreview(edit, { name: 'Jane Example', email: 'jane@example.com' },
      { name: 'Jane New', email: 'jane@example.com' });
    expect(rows).toContainEqual(expect.objectContaining(
      { label: 'Name', before: 'Jane Example', after: 'Jane New', changed: true }));
    expect(rows.find((r: {label:string}) => r.label === 'Email').changed).toBe(false);
    const refund = opsFor('refunds').find((o: {op:string}) => o.op === 'create');
    const rrows = changePreview(refund, null, { amount: '12.50' });
    expect(rrows[0].after).toContain('12.50');
  });
  it('typed confirmation: verb for destructive, verb + amount for money', () => {
    const del = opsFor('customers').find((o: {op:string}) => o.op === 'delete');
    expect(confirmationMatches(del, { verb: 'DELETE' })).toBe(true);
    expect(confirmationMatches(del, { verb: 'delete' })).toBe(false);
    expect(confirmationMatches(del, { verb: '' })).toBe(false);
    const refund = opsFor('refunds').find((o: {op:string}) => o.op === 'create');
    expect(confirmationMatches(refund, { verb: 'REFUND', amount: '50.00' }, 5000)).toBe(true);
    expect(confirmationMatches(refund, { verb: 'REFUND', amount: '49.00' }, 5000)).toBe(false);
    expect(confirmationMatches(refund, { verb: 'REFUND' }, 5000)).toBe(false);
    const create = opsFor('products').find((o: {op:string}) => o.op === 'create');
    expect(confirmationMatches(create, {})).toBe(true); // R1: no typing
  });
  it('simulated CRUD is local, pure and honest about once-only values', () => {
    const before = JSON.stringify(SAMPLE_STRIPE_DATA);
    const created = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'products', op: 'create', params: { name: 'New Sample Product' } });
    expect(created.data.products.some((p: {name:string}) => p.name === 'New Sample Product')).toBe(true);
    expect(created.result.message).toMatch(/created/i);
    const archived = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'products', op: 'archive', id: 'prod_sample_01', params: {} });
    expect(archived.data.products.find((p: {id:string}) => p.id === 'prod_sample_01').active).toBe(false);
    const deleted = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'customers', op: 'delete', id: 'cus_sample_03', params: {} });
    expect(deleted.data.customers.some((c: {id:string}) => c.id === 'cus_sample_03')).toBe(false);
    const refund = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'refunds', op: 'create', id: 'pi_sample_01', params: { amount: '50.00' } });
    expect(refund.data.refunds.length).toBe(SAMPLE_STRIPE_DATA.refunds.length + 1);
    expect(refund.data.refunds[0].amount).toBe(5000);
    const hook = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'webhookEndpoints', op: 'create', params: { url: 'https://example.com/hook' } });
    expect(hook.result.once.value).toMatch(/sample/);
    expect(JSON.stringify(hook.data)).not.toContain(hook.result.once.value);
    const checkout = applySimulatedCrud(SAMPLE_STRIPE_DATA,
      { resource: 'checkoutSessions', op: 'create', params: { priceId: 'price_sample_01' } });
    expect(checkout.result.once.value).toContain('sample');
    expect(JSON.stringify(SAMPLE_STRIPE_DATA)).toBe(before); // input untouched
  });
  it('sample data carries tax/shipping rates and CRUD-ready rows', () => {
    expect(SAMPLE_STRIPE_DATA.taxRates.length).toBeGreaterThan(0);
    expect(SAMPLE_STRIPE_DATA.shippingRates.length).toBeGreaterThan(0);
    expect(SAMPLE_STRIPE_DATA.invoices.some((i: {status:string}) => i.status === 'draft')).toBe(true);
    expect(SAMPLE_STRIPE_DATA.refunds.some((r: {status:string}) => r.status === 'pending')).toBe(true);
    expect(SAMPLE_STRIPE_DATA.customers[0].paymentMethods.length).toBeGreaterThan(0);
    const blob = JSON.stringify(SAMPLE_STRIPE_DATA);
    const emails = blob.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [];
    expect(emails.every((e: string) => e.endsWith('@example.com'))).toBe(true);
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

describe('stripe CRUD gaps (Dec 31)', () => {
  it('coupon repeating shows/validates/submits duration_in_months only when repeating', () => {
    const create = findOp('coupons', 'create');
    const names = (v: Record<string, unknown>) =>
      visibleFields(create, v).map((f: {name:string}) => f.name);
    expect(names({ duration: 'once' })).not.toContain('durationInMonths');
    expect(names({ duration: 'repeating' })).toContain('durationInMonths');
    const base = { name: 'Launch', percentOff: '10', duration: 'repeating' };
    expect(validateCrudForm(create, base)).toHaveProperty('durationInMonths');
    expect(validateCrudForm(create, { ...base, durationInMonths: '0' }))
      .toHaveProperty('durationInMonths');
    expect(validateCrudForm(create, { ...base, durationInMonths: '3' })).toEqual({});
    expect((paramsFromValues(create, { ...base, durationInMonths: '3' }) as Record<string, unknown>)
      .durationInMonths).toBe(3);
  });
  it('payment row actions cover PI capture/cancel/confirm and charge capture', () => {
    const acts = (row: Record<string, unknown>) =>
      paymentActionsFor(row).map((a: {resource:string;op:string}) =>
        a.resource + '.' + a.op);
    expect(acts({ id: 'pi_1', status: 'requires_capture' }))
      .toContain('paymentIntents.capture');
    expect(acts({ id: 'pi_1', status: 'requires_confirmation' }))
      .toEqual(expect.arrayContaining(
        ['paymentIntents.confirm', 'paymentIntents.cancel']));
    expect(acts({ id: 'ch_1', status: 'pending', captured: false }))
      .toContain('charges.capture');
    expect(findOp('paymentIntents', 'cancel').verb).toBeUndefined();
    expect(confirmationMatches(findOp('paymentIntents', 'capture'),
      { verb: 'CAPTURE', amount: '50.00' }, 5000)).toBe(true);
  });
  it('checkout success URL is explicit, settings-defaulted, https only', () => {
    const create = findOp('checkoutSessions', 'create');
    expect(DEFAULT_SETTINGS.checkoutSuccessUrl)
      .toBe('https://bounty.jobhunter07.com/');
    expect((defaultValues(create, null) as Record<string, unknown>).successUrl)
      .toBe('https://bounty.jobhunter07.com/');
    expect(validateCrudForm(create, { priceId: 'price_1', mode: 'payment',
      successUrl: 'http://example.com/' })).toHaveProperty('successUrl');
    expect(validateCrudForm(create, { priceId: 'price_1', mode: 'payment',
      successUrl: 'https://bounty.jobhunter07.com/' })).toEqual({});
  });
  it('subscription update edits all items and keeps single-item seeding', () => {
    const update = findOp('subscriptions', 'update');
    const row = SAMPLE_STRIPE_DATA.subscriptions[0] as unknown as
      { items: Array<Record<string, unknown>> };
    expect(row.items.length).toBeGreaterThanOrEqual(2);
    expect((defaultValues(update, row) as Record<string, unknown>).items).toHaveLength(row.items.length);
    expect((defaultValues(update, { priceId: 'price_9', quantity: 2 }) as Record<string, unknown>).items)
      .toEqual([{ priceId: 'price_9', quantity: 2 }]);
    expect(validateCrudForm(update, { items: [] })).toHaveProperty('items');
    expect((paramsFromValues(update, { items: [
      { id: 'si_1', priceId: 'price_1', quantity: '2' },
      { id: 'si_2', priceId: 'price_2', quantity: 1, deleted: true },
    ] }) as Record<string, unknown>).items).toEqual([
      { id: 'si_1', priceId: 'price_1', quantity: 2 },
      { id: 'si_2', deleted: true }]);
  });
});
