// Admin > Stripe — pure logic + sample data (plain JS, shared
// byte-identical between design Storybook and Admin; no TS, no MUI).
// Money is integer minor units, times are epoch seconds (contract.md).
// Sample data is Storybook / preview only — never a production render.

export const SUBSECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "sessions", label: "Checkout Sessions" },
  { id: "payments", label: "Payments" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "customers", label: "Customers" },
  { id: "products", label: "Products, Prices & Payment Links" },
  { id: "coupons", label: "Coupons & Promotion Codes" },
  { id: "invoices", label: "Invoices" },
  { id: "payouts", label: "Payouts" },
  { id: "disputes", label: "Disputes & Refunds" },
  { id: "events", label: "Events & Webhooks" },
  { id: "reconciliation", label: "Reconciliation" },
  { id: "connection", label: "Connection & Settings" },
];

export const DEFAULT_SETTINGS = {
  defaultRangeDays: 30, pageSize: 25, staleAfterMinutes: 5, expiryWarningHours: 6,
};

export function formatMoney(cents, currency) {
  if (cents === null || cents === undefined || Number.isNaN(Number(cents))) return "—";
  const cur = String(currency || "usd").toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: cur })
      .format(Number(cents) / 100);
  } catch {
    return "$" + (Number(cents) / 100).toFixed(2);
  }
}

export function formatWhenET(epochSec) {
  if (!epochSec) return "—";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  }).format(new Date(epochSec * 1000));
}

export function statusLabel(status) {
  if (!status) return "—";
  return String(status).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function funnel(input) {
  const f = input || {};
  const opened = Number(f.opened) || 0;
  const complete = Number(f.complete) || 0;
  const paid = Number(f.paid) || 0;
  const pct = (n) => (opened > 0 ? Math.round((n / opened) * 1000) / 10 : 0);
  return { opened, complete, paid, conversionPct: pct(paid), completePct: pct(complete) };
}

export function filterSessions(rows, filters) {
  const f = filters || {};
  const q = String(f.search || "").trim().toLowerCase();
  return (rows || []).filter((r) =>
    (!f.status || f.status === "all" || r.status === f.status) &&
    (!f.paymentStatus || f.paymentStatus === "all" || r.paymentStatus === f.paymentStatus) &&
    (!q || [r.id, r.customerEmail, r.productName, r.cohort, r.clientReferenceId]
      .some((v) => String(v || "").toLowerCase().includes(q))));
}

export function toCsv(rows, cols) {
  const esc = (v) => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [cols.join(",")]
    .concat((rows || []).map((r) => cols.map((c) => esc(r[c])).join(",")))
    .join("\n");
}

// Verified Dashboard list routes only (research-stripe-api.md §4);
// payment-link detail is the one verified detail route in the contract.
const D = "https://dashboard.stripe.com";
export const DASHBOARD_LINKS = {
  home: D, payments: D + "/payments", subscriptions: D + "/subscriptions",
  customers: D + "/customers", products: D + "/products",
  paymentLinks: D + "/payment-links", coupons: D + "/coupons",
  invoices: D + "/invoices", payouts: D + "/payouts",
  disputes: D + "/disputes", events: D + "/workbench/events",
  webhooks: D + "/webhooks", balance: D + "/balance/overview",
  apiKeys: D + "/apikeys",
};

// Fixed sample clock: Dec 30, 2026, 10:00 AM ET.
const T = 1798642800, H = 3600, DAY = 86400;

export const SAMPLE_STRIPE_DATA = {
  connected: true, livemode: true,
  account: { id: "acct_sample0007", name: "JobHunter07 (sample)" },
  fetchedAt: T, stale: false, error: null,
  overview: {
    currency: "usd", balanceAvailable: 41250, balancePending: 15000,
    gross: 87500, fees: 2618, net: 84882, mrr: 35000, mrrTrialing: 10000,
    subscriptions: { active: 6, trialing: 2, pastDue: 1, canceled: 1, total: 10 },
    customers: 11, payments: { succeeded: 14, failed: 2, refunded: 1 },
    funnel: { opened: 42, complete: 17, paid: 14, conversionPct: 33.3 },
    openExpiringSoon: 1,
    firstSale: { done: true, at: T - 21 * DAY, amount: 5000, currency: "usd" },
  },
  sessions: [
    { id: "cs_sample_open01", status: "open", paymentStatus: "unpaid", mode: "subscription", amountTotal: 5000, currency: "usd", created: T - 2 * H, expiresAt: T + 3 * H, customerEmail: "pat@example.com", productName: "Founding Member — Cohort 1", paymentLinkId: "plink_sample01", cohort: "Cohort 1", clientReferenceId: "sample-ref-1", successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample01" },
    { id: "cs_sample_paid01", status: "complete", paymentStatus: "paid", mode: "subscription", amountTotal: 5000, currency: "usd", created: T - DAY, expiresAt: T - DAY + 23 * H, customerEmail: "jane@example.com", productName: "Founding Member — Cohort 1", paymentLinkId: "plink_sample01", cohort: "Cohort 1", clientReferenceId: "sample-ref-2", successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample01" },
    { id: "cs_sample_paid02", status: "complete", paymentStatus: "paid", mode: "payment", amountTotal: 700, currency: "usd", created: T - 2 * DAY, expiresAt: T - 2 * DAY + 23 * H, customerEmail: "sam@example.com", productName: "Supporter", paymentLinkId: "plink_sample02", cohort: null, clientReferenceId: "sample-ref-3", successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample02" },
    { id: "cs_sample_exp01", status: "expired", paymentStatus: "unpaid", mode: "subscription", amountTotal: 5000, currency: "usd", created: T - 3 * DAY, expiresAt: T - 2 * DAY, customerEmail: "lee@example.com", productName: "Founding Member — Cohort 1", paymentLinkId: "plink_sample01", cohort: "Cohort 1", clientReferenceId: "sample-ref-4", successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample01" },
    { id: "cs_sample_trial1", status: "complete", paymentStatus: "no_payment_required", mode: "subscription", amountTotal: 0, currency: "usd", created: T - 4 * DAY, expiresAt: T - 3 * DAY, customerEmail: "robin@example.com", productName: "Founding Member — Cohort 1 (trial)", paymentLinkId: "plink_sample01", cohort: "Cohort 1", clientReferenceId: "sample-ref-5", successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample01" },
  ],
  payments: [
    { id: "pi_sample_01", status: "succeeded", amount: 5000, currency: "usd", fee: 175, net: 4825, created: T - DAY, customerEmail: "jane@example.com", description: "Founding Member — Cohort 1", failureMessage: null, refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
    { id: "pi_sample_02", status: "succeeded", amount: 700, currency: "usd", fee: 50, net: 650, created: T - 2 * DAY, customerEmail: "sam@example.com", description: "Supporter", failureMessage: null, refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
    { id: "pi_sample_03", status: "failed", amount: 5000, currency: "usd", fee: null, net: null, created: T - 2 * DAY - H, customerEmail: "lee@example.com", description: "Founding Member — Cohort 1", failureMessage: "Your card was declined. (sample)", refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
    { id: "pi_sample_04", status: "succeeded", amount: 5000, currency: "usd", fee: 175, net: 4825, created: T - 9 * DAY, customerEmail: "alex@example.com", description: "Founding Member — Cohort 1", failureMessage: null, refunded: true, dashboardUrl: DASHBOARD_LINKS.payments },
  ],
  subscriptions: [
    { id: "sub_sample_01", status: "active", customerEmail: "jane@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T + 29 * DAY, cancelAtPeriodEnd: false, dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_02", status: "trialing", customerEmail: "robin@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: T + 3 * DAY, currentPeriodEnd: T + 3 * DAY, cancelAtPeriodEnd: false, dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_03", status: "past_due", customerEmail: "casey@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T - 2 * DAY, cancelAtPeriodEnd: false, dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_04", status: "canceled", customerEmail: "drew@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T - 12 * DAY, cancelAtPeriodEnd: true, dashboardUrl: DASHBOARD_LINKS.subscriptions },
  ],
  customers: [
    { id: "cus_sample_01", email: "jane@example.com", name: "Jane Example", created: T - 21 * DAY, subscriptions: 1, totalSpent: 10000, currency: "usd", delinquent: false, dashboardUrl: DASHBOARD_LINKS.customers },
    { id: "cus_sample_02", email: "casey@example.com", name: "Casey Example", created: T - 32 * DAY, subscriptions: 1, totalSpent: 5000, currency: "usd", delinquent: true, dashboardUrl: DASHBOARD_LINKS.customers },
    { id: "cus_sample_03", email: "sam@example.com", name: "Sam Example", created: T - 2 * DAY, subscriptions: 0, totalSpent: 700, currency: "usd", delinquent: false, dashboardUrl: DASHBOARD_LINKS.customers },
  ],
  products: [
    { id: "prod_sample_01", name: "Founding Member — Cohort 1", active: true, prices: [{ id: "price_sample_01", amount: 5000, currency: "usd", interval: "month", active: true }], dashboardUrl: DASHBOARD_LINKS.products },
    { id: "prod_sample_02", name: "Supporter", active: true, prices: [{ id: "price_sample_02", amount: 700, currency: "usd", interval: null, active: true }], dashboardUrl: DASHBOARD_LINKS.products },
  ],
  paymentLinks: [
    { id: "plink_sample01", active: true, productName: "Founding Member — Cohort 1", amount: 5000, currency: "usd", url: "https://buy.stripe.com/sample-founding", sessionsOpened: 35, sessionsComplete: 15, sessionsPaid: 12, conversionPct: 34.3, revenue: 60000, cohort: "Cohort 1", dashboardUrl: D + "/payment-links/plink_sample01" },
    { id: "plink_sample02", active: true, productName: "Supporter", amount: 700, currency: "usd", url: "https://buy.stripe.com/sample-supporter", sessionsOpened: 7, sessionsComplete: 2, sessionsPaid: 2, conversionPct: 28.6, revenue: 1400, cohort: null, dashboardUrl: D + "/payment-links/plink_sample02" },
  ],
  coupons: [
    { id: "TEST100", name: "Test account full discount (sample)", percentOff: 100, amountOff: null, currency: null, timesRedeemed: 3, maxRedemptions: null, redeemBy: null, valid: true },
    { id: "FOUNDING10", name: "Founding launch 10% (sample)", percentOff: 10, amountOff: null, currency: null, timesRedeemed: 2, maxRedemptions: 25, redeemBy: T + 30 * DAY, valid: true },
  ],
  promotionCodes: [
    { id: "promo_sample_01", code: "SAMPLE10", active: true, timesRedeemed: 2, maxRedemptions: 25, expiresAt: T + 30 * DAY, couponName: "Founding launch 10% (sample)" },
  ],
  invoices: [
    { id: "in_sample_01", status: "paid", amountDue: 5000, amountPaid: 5000, currency: "usd", customerEmail: "jane@example.com", dueDate: null, created: T - DAY, dashboardUrl: DASHBOARD_LINKS.invoices },
    { id: "in_sample_02", status: "open", amountDue: 5000, amountPaid: 0, currency: "usd", customerEmail: "casey@example.com", dueDate: T + 4 * DAY, created: T - 2 * DAY, dashboardUrl: DASHBOARD_LINKS.invoices },
  ],
  payouts: [
    { id: "po_sample_01", status: "paid", amount: 38400, currency: "usd", arrivalDate: T - 3 * DAY, created: T - 5 * DAY, dashboardUrl: DASHBOARD_LINKS.payouts },
    { id: "po_sample_02", status: "in_transit", amount: 12825, currency: "usd", arrivalDate: T + 2 * DAY, created: T - DAY, dashboardUrl: DASHBOARD_LINKS.payouts },
  ],
  disputes: [
    { id: "dp_sample_01", status: "needs_response", reason: "fraudulent", amount: 5000, currency: "usd", created: T - DAY, evidenceDueBy: T + 6 * DAY, dashboardUrl: DASHBOARD_LINKS.disputes },
  ],
  refunds: [
    { id: "re_sample_01", status: "succeeded", amount: 5000, currency: "usd", created: T - 8 * DAY, reason: "requested_by_customer", dashboardUrl: DASHBOARD_LINKS.payments },
  ],
  events: [
    { id: "evt_sample_01", type: "checkout.session.completed", created: T - DAY, dashboardUrl: DASHBOARD_LINKS.events },
    { id: "evt_sample_02", type: "invoice.payment_failed", created: T - 2 * DAY, dashboardUrl: DASHBOARD_LINKS.events },
    { id: "evt_sample_03", type: "charge.dispute.created", created: T - DAY - H, dashboardUrl: DASHBOARD_LINKS.events },
  ],
  webhooks: {
    endpoints: [{ id: "we_sample_01", url: "https://hunt.jobhunter07.com/webhooks/stripe", status: "enabled", enabledEvents: ["checkout.session.completed", "invoice.payment_failed", "customer.subscription.deleted"] }],
    d1: { processed: 128, failed: 1, lastAt: T - DAY, byType: { "checkout.session.completed": 17, "invoice.paid": 14 } },
  },
  reconciliation: {
    foundingMembers: 9, entitled: 8,
    alerts: [
      { severity: "warning", kind: "past_due", message: "1 subscription is past due (sample).", link: DASHBOARD_LINKS.subscriptions },
      { severity: "warning", kind: "dispute", message: "1 dispute needs a response before its evidence deadline (sample).", link: DASHBOARD_LINKS.disputes },
      { severity: "info", kind: "expiring", message: "1 open checkout session expires within the warning window (sample).", link: DASHBOARD_LINKS.payments },
    ],
    mismatches: [
      { kind: "entitlement", message: "casey@example.com is entitled in the database but past due in Stripe (sample).", link: DASHBOARD_LINKS.subscriptions },
    ],
  },
  connection: {
    secretPresent: true, webhookSecretPresent: true, lastSyncAt: T, lastError: null,
    dashboardLinks: DASHBOARD_LINKS,
  },
  hasMore: { sessions: false, payments: false, subscriptions: false, customers: false },
};

// Honest zero state, shaped like Brian's real Dec 30, 2026 numbers:
// $0, 0 paid, sessions opened and unpaid. Storybook only.
export const SAMPLE_STRIPE_EMPTY = {
  connected: true, livemode: true,
  account: { id: "acct_sample0007", name: "JobHunter07 (sample)" },
  fetchedAt: T, stale: false, error: null,
  overview: {
    currency: "usd", balanceAvailable: 0, balancePending: 0,
    gross: 0, fees: 0, net: 0, mrr: 0, mrrTrialing: 0,
    subscriptions: { active: 0, trialing: 0, pastDue: 0, canceled: 0, total: 0 },
    customers: 0, payments: { succeeded: 0, failed: 0, refunded: 0 },
    funnel: { opened: 19, complete: 0, paid: 0, conversionPct: 0 },
    openExpiringSoon: 1,
    firstSale: { done: false, at: null, amount: null, currency: "usd" },
  },
  sessions: [
    { id: "cs_sample_open07", status: "open", paymentStatus: "unpaid", mode: "payment", amountTotal: 700, currency: "usd", created: T - 5 * H, expiresAt: T + 18 * H, customerEmail: null, productName: "Supporter", paymentLinkId: "plink_sample02", cohort: null, clientReferenceId: null, successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample02" },
    { id: "cs_sample_exp07", status: "expired", paymentStatus: "unpaid", mode: "subscription", amountTotal: 5000, currency: "usd", created: T - 6 * DAY, expiresAt: T - 5 * DAY, customerEmail: null, productName: "Founding Member — Cohort 1", paymentLinkId: "plink_sample01", cohort: "Cohort 1", clientReferenceId: null, successUrl: null, dashboardUrl: DASHBOARD_LINKS.payments, paymentLinkUrl: D + "/payment-links/plink_sample01" },
  ],
  payments: [], subscriptions: [], customers: [],
  products: SAMPLE_STRIPE_DATA.products, paymentLinks: [
    { id: "plink_sample01", active: true, productName: "Founding Member — Cohort 1", amount: 5000, currency: "usd", url: "https://buy.stripe.com/sample-founding", sessionsOpened: 18, sessionsComplete: 0, sessionsPaid: 0, conversionPct: 0, revenue: 0, cohort: "Cohort 1", dashboardUrl: D + "/payment-links/plink_sample01" },
    { id: "plink_sample02", active: true, productName: "Supporter", amount: 700, currency: "usd", url: "https://buy.stripe.com/sample-supporter", sessionsOpened: 1, sessionsComplete: 0, sessionsPaid: 0, conversionPct: 0, revenue: 0, cohort: null, dashboardUrl: D + "/payment-links/plink_sample02" },
  ],
  coupons: SAMPLE_STRIPE_DATA.coupons, promotionCodes: [],
  invoices: [], payouts: [], disputes: [], refunds: [],
  events: [{ id: "evt_sample_07", type: "checkout.session.expired", created: T - 5 * DAY, dashboardUrl: DASHBOARD_LINKS.events }],
  webhooks: {
    endpoints: SAMPLE_STRIPE_DATA.webhooks.endpoints,
    d1: { processed: 18, failed: 0, lastAt: T - 5 * DAY, byType: { "checkout.session.expired": 18 } },
  },
  reconciliation: {
    foundingMembers: 0, entitled: 0,
    alerts: [{ severity: "info", kind: "first_sale", message: "No payments yet — the first sale has not happened.", link: DASHBOARD_LINKS.payments }],
    mismatches: [],
  },
  connection: {
    secretPresent: true, webhookSecretPresent: true, lastSyncAt: T, lastError: null,
    dashboardLinks: DASHBOARD_LINKS,
  },
  hasMore: { sessions: true },
};

export const SAMPLE_STRIPE_NOT_CONNECTED = {
  connected: false, livemode: null, account: null, fetchedAt: T,
  stale: false, error: { code: "stripe_not_configured", message: "Stripe is not connected yet." },
  overview: null, sessions: [], payments: [], subscriptions: [], customers: [],
  products: [], paymentLinks: [], coupons: [], promotionCodes: [], invoices: [],
  payouts: [], disputes: [], refunds: [], events: [],
  webhooks: { endpoints: [], d1: { processed: 0, failed: 0, lastAt: null, byType: {} } },
  reconciliation: { foundingMembers: 0, entitled: 0, alerts: [], mismatches: [] },
  connection: {
    secretPresent: false, webhookSecretPresent: false, lastSyncAt: null,
    lastError: "stripe_not_configured", dashboardLinks: DASHBOARD_LINKS,
  },
  hasMore: {},
};
