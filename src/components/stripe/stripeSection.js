// Admin > Stripe — pure logic + sample data (plain JS, shared
// byte-identical between design Storybook and Admin; no TS, no MUI).
// Money is integer minor units, times are epoch seconds (contract.md).
// CRUD v2 (contract-crud.md): ops catalog, write gates (default OFF),
// form validation, change-preview, typed confirmation, and simulated
// local-state CRUD for Storybook/preview sample data only. Real writes
// go through Admin onMutate -> POST /admin/stripe/mutate; this file
// never fetches and never sees a secret.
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
  { id: "tax", label: "Tax & Shipping Rates" },
  { id: "disputes", label: "Disputes & Refunds" },
  { id: "events", label: "Events & Webhooks" },
  { id: "reconciliation", label: "Reconciliation" },
  { id: "connection", label: "Connection & Settings" },
];

export const DEFAULT_SETTINGS = {
  defaultRangeDays: 30, pageSize: 25, staleAfterMinutes: 5, expiryWarningHours: 6,
  /* Where a checkout customer lands after paying when Brian creates
     a session in Admin. Settings stripe.admin.checkoutSuccessUrl
     overrides; never the silent root homepage (Dec 31 gap). */
  checkoutSuccessUrl: "https://bounty.jobhunter07.com/",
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
    { id: "pi_sample_05", status: "requires_capture", amount: 5000, currency: "usd", fee: null, net: null, created: T - 3 * H, customerEmail: "pat@example.com", description: "Founding Member — Cohort 1 (authorized, sample)", failureMessage: null, refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
    { id: "pi_sample_06", status: "requires_confirmation", amount: 5000, currency: "usd", fee: null, net: null, created: T - 2 * H, customerEmail: "jane@example.com", description: "Founding Member — Cohort 1 (awaiting confirm, sample)", failureMessage: null, refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
    { id: "ch_sample_01", status: "pending", captured: false, amount: 700, currency: "usd", fee: null, net: null, created: T - H, customerEmail: "sam@example.com", description: "Supporter (authorized charge, sample)", failureMessage: null, refunded: false, dashboardUrl: DASHBOARD_LINKS.payments },
  ],
  subscriptions: [
    { id: "sub_sample_01", status: "active", customerEmail: "jane@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T + 29 * DAY, cancelAtPeriodEnd: false, items: [{ id: "si_sample_01", priceId: "price_sample_01", quantity: 1 }, { id: "si_sample_02", priceId: "price_sample_02", quantity: 1 }], dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_02", status: "trialing", customerEmail: "robin@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: T + 3 * DAY, currentPeriodEnd: T + 3 * DAY, cancelAtPeriodEnd: false, dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_03", status: "past_due", customerEmail: "casey@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T - 2 * DAY, cancelAtPeriodEnd: false, dashboardUrl: DASHBOARD_LINKS.subscriptions },
    { id: "sub_sample_04", status: "canceled", customerEmail: "drew@example.com", productName: "Founding Member — Cohort 1", priceAmount: 5000, currency: "usd", interval: "month", cohort: "Cohort 1", trialEnd: null, currentPeriodEnd: T - 12 * DAY, cancelAtPeriodEnd: true, dashboardUrl: DASHBOARD_LINKS.subscriptions },
  ],
  customers: [
    { id: "cus_sample_01", email: "jane@example.com", name: "Jane Example", description: "Founding Member (sample)", created: T - 21 * DAY, subscriptions: 1, totalSpent: 10000, currency: "usd", delinquent: false, paymentMethods: [{ id: "pm_sample_01", brand: "visa", last4: "4242" }], dashboardUrl: DASHBOARD_LINKS.customers },
    { id: "cus_sample_02", email: "casey@example.com", name: "Casey Example", description: "", created: T - 32 * DAY, subscriptions: 1, totalSpent: 5000, currency: "usd", delinquent: true, paymentMethods: [{ id: "pm_sample_02", brand: "mastercard", last4: "4444" }], dashboardUrl: DASHBOARD_LINKS.customers },
    { id: "cus_sample_03", email: "sam@example.com", name: "Sam Example", description: "", created: T - 2 * DAY, subscriptions: 0, totalSpent: 700, currency: "usd", delinquent: false, paymentMethods: [], dashboardUrl: DASHBOARD_LINKS.customers },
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
    { id: "in_sample_03", status: "draft", amountDue: 700, amountPaid: 0, currency: "usd", customerEmail: "sam@example.com", dueDate: null, created: T - H, dashboardUrl: DASHBOARD_LINKS.invoices },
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
    { id: "re_sample_02", status: "pending", amount: 700, currency: "usd", created: T - 2 * H, reason: "duplicate", dashboardUrl: DASHBOARD_LINKS.payments },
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
  taxRates: [
    { id: "txr_sample_01", displayName: "PA Sales Tax (sample)", percentage: 6, inclusive: false, active: true, jurisdiction: "PA", dashboardUrl: DASHBOARD_LINKS.products },
  ],
  shippingRates: [
    { id: "shr_sample_01", displayName: "Standard Delivery (sample)", amount: 500, currency: "usd", active: true, deliveryEstimate: "3-5 business days", dashboardUrl: DASHBOARD_LINKS.products },
  ],
  connection: {
    secretPresent: true, webhookSecretPresent: true, lastSyncAt: T, lastError: null,
    manualPayouts: true,
    billingPortal: { headline: "Manage your JobHunter07 membership (sample)", privacyPolicyUrl: "https://jobhunter07.com/privacy", termsUrl: "https://jobhunter07.com/terms" },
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
  taxRates: SAMPLE_STRIPE_DATA.taxRates, shippingRates: SAMPLE_STRIPE_DATA.shippingRates,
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
  payouts: [], disputes: [], refunds: [], events: [], taxRates: [], shippingRates: [],
  webhooks: { endpoints: [], d1: { processed: 0, failed: 0, lastAt: null, byType: {} } },
  reconciliation: { foundingMembers: 0, entitled: 0, alerts: [], mismatches: [] },
  connection: {
    secretPresent: false, webhookSecretPresent: false, lastSyncAt: null,
    lastError: "stripe_not_configured", dashboardLinks: DASHBOARD_LINKS,
  },
  hasMore: {},
};

// ------------------------------------------------------------------
// CRUD v2 — ops catalog (contract-crud.md ops table), write gates,
// validation, change-preview, typed confirmation, simulated CRUD.
// Tier: R1 low, R2 guarded, R3 money/state, R4 destructive/money.
// Typed verb required for destructive ops and R3+ state ops; typed
// amount additionally for money ops. Server re-verifies for R2+.
// ------------------------------------------------------------------

export const DEFAULT_WRITE_GATES = {
  enabled: false, catalog: false, customers: false, billing: false,
  payments: false, refunds: false, disputes: false, payouts: false,
  webhooks: false, destructive: false,
  maxRefundCents: null, maxPayoutCents: null, typedConfirmationAboveCents: 0,
};
// Storybook sample only: every gate on so CRUD can be reviewed.
export const SAMPLE_WRITE_GATES_ON = {
  enabled: true, catalog: true, customers: true, billing: true,
  payments: true, refunds: true, disputes: true, payouts: true,
  webhooks: true, destructive: true,
  maxRefundCents: null, maxPayoutCents: null, typedConfirmationAboveCents: 0,
};

const F = (name, label, type, opts) => ({ name, label, type: type || "text", ...(opts || {}) });
const nameF = (req) => F("name", "Name", "text", { required: !!req });
const descF = F("description", "Description", "textarea");
const metaF = F("metadata", "Metadata (key=value, one per line)", "textarea",
  { help: "Optional. Never put secrets or card data in metadata." });
const amountF = (label) => F("amount", label || "Amount (USD)", "money", { required: true });
const activeF = F("active", "Active", "checkbox");
const OP = (resource, op, label, tier, gate, opts) =>
  ({ resource, op, label, tier, gate, fields: [], ...(opts || {}) });

/** @type {Record<string, Array<any>>} */
export const CRUD_OPS = {
  products: [
    OP("products", "create", "Create Product", 1, "catalog",
      { fields: [nameF(true), descF, activeF, metaF] }),
    OP("products", "update", "Edit Product", 1, "catalog",
      { fields: [nameF(true), descF, activeF, metaF] }),
    OP("products", "archive", "Archive Product", 2, "catalog",
      { verb: "ARCHIVE", destructive: true,
        note: "Archiving hides the product from new checkouts. Existing subscriptions keep billing." }),
    OP("products", "reactivate", "Reactivate Product", 2, "catalog"),
    OP("products", "delete", "Delete Product", 3, "catalog",
      { verb: "DELETE", destructive: true,
        note: "Stripe only deletes a product with no prices. If prices exist, archive instead." }),
  ],
  prices: [
    OP("prices", "create", "Create Price", 1, "catalog", { fields: [
      F("productId", "Product ID", "text", { required: true }),
      amountF("Amount (USD)"),
      F("interval", "Billing Interval", "select",
        { options: ["one-time", "month", "year"], required: true }),
      F("nickname", "Nickname", "text"), metaF] }),
    OP("prices", "update", "Edit Price", 1, "catalog", { fields: [
      F("nickname", "Nickname", "text"), activeF,
      F("lookupKey", "Lookup Key", "text"), metaF],
      note: "A price amount can never change in Stripe. Clone it to create a new price at a new amount." }),
    OP("prices", "archive", "Archive Price", 2, "catalog",
      { verb: "ARCHIVE", destructive: true }),
    OP("prices", "reactivate", "Reactivate Price", 2, "catalog"),
    OP("prices", "clone", "Clone Price (New Amount)", 1, "catalog", { fields: [
      amountF("New Amount (USD)"), F("nickname", "Nickname", "text")],
      note: "Creates a brand-new price. The old price stays for existing subscriptions." }),
  ],
  paymentLinks: [
    OP("paymentLinks", "create", "Create Payment Link", 2, "catalog", { fields: [
      F("priceId", "Price ID", "text", { required: true }),
      F("quantity", "Quantity", "number", { required: true }),
      F("allowPromotionCodes", "Allow Promotion Codes", "checkbox"), metaF] }),
    OP("paymentLinks", "update", "Edit Payment Link", 2, "catalog",
      { fields: [activeF, F("allowPromotionCodes", "Allow Promotion Codes", "checkbox"), metaF] }),
    OP("paymentLinks", "deactivate", "Deactivate Payment Link", 2, "catalog",
      { verb: "DEACTIVATE", destructive: true,
        note: "The buy page stops accepting payments. Sessions already open can still finish." }),
    OP("paymentLinks", "reactivate", "Reactivate Payment Link", 2, "catalog"),
  ],
  coupons: [
    OP("coupons", "create", "Create Coupon", 2, "catalog", { fields: [
      nameF(true),
      F("percentOff", "Percent Off", "percent"),
      F("amountOff", "Amount Off (USD)", "money"),
      F("duration", "Duration", "select",
        { options: ["once", "repeating", "forever"], required: true }),
      F("durationInMonths", "Duration In Months", "number",
        { showWhen: { field: "duration", equals: "repeating" },
          help: "How many months a repeating discount runs. Required for repeating coupons." }),
      F("maxRedemptions", "Max Redemptions", "number"), metaF],
      note: "Set percent off or amount off, not both. A repeating coupon also needs its months." }),
    OP("coupons", "update", "Edit Coupon", 1, "catalog", { fields: [nameF(true), metaF],
      note: "Only the name and metadata can change. Discount terms are fixed at creation." }),
    OP("coupons", "delete", "Delete Coupon", 3, "catalog",
      { verb: "DELETE", destructive: true,
        note: "Deleting stops new redemptions. Discounts already applied keep running." }),
  ],
  promotionCodes: [
    OP("promotionCodes", "create", "Create Promotion Code", 2, "catalog", { fields: [
      F("code", "Code Customers Type", "text", { required: true }),
      F("couponId", "Coupon ID", "text", { required: true }),
      F("maxRedemptions", "Max Redemptions", "number"), activeF, metaF] }),
    OP("promotionCodes", "update", "Edit Promotion Code", 2, "catalog",
      { fields: [activeF, metaF] }),
    OP("promotionCodes", "deactivate", "Deactivate Promotion Code", 2, "catalog",
      { verb: "DEACTIVATE", destructive: true }),
  ],
  customers: [
    OP("customers", "create", "Create Customer", 1, "customers", { fields: [
      F("email", "Email", "email", { required: true }), nameF(false), descF, metaF] }),
    OP("customers", "update", "Edit Customer", 1, "customers", { fields: [
      F("email", "Email", "email", { required: true }), nameF(false), descF, metaF] }),
    OP("customers", "detachPaymentMethod", "Detach Payment Method", 2, "customers",
      { verb: "DETACH", destructive: true, fields: [
        F("paymentMethodId", "Payment Method ID", "text", { required: true })],
        note: "Only brand and last 4 are ever shown. Raw card data never enters Admin." }),
    OP("customers", "delete", "Delete Customer", 4, "customers",
      { verb: "DELETE", destructive: true,
        note: "Permanent. Active subscriptions are canceled and payment methods detached by Stripe." }),
  ],
  subscriptions: [
    OP("subscriptions", "create", "Create Subscription", 3, "billing",
      { verb: "CREATE", fields: [
        F("customerId", "Customer ID", "text", { required: true }),
        F("priceId", "Price ID", "text", { required: true }),
        F("quantity", "Quantity", "number", { required: true }),
        F("trialDays", "Trial Days", "number"), metaF],
        note: "Charges the customer's saved payment method. No raw card entry here." }),
    OP("subscriptions", "update", "Edit Subscription", 3, "billing",
      { verb: "SAVE", fields: [
        F("items", "Subscription Items", "items",
          { help: "Every item on the subscription. Add an item, remove one, or change a price or quantity. At least one item must stay." }),
        F("trialDays", "Trial Days Left", "number"), metaF],
        note: "Price or quantity changes can prorate the current period." }),
    OP("subscriptions", "cancelAtPeriodEnd", "Cancel At Period End", 2, "billing",
      { verb: "CANCEL", destructive: true,
        note: "The customer keeps access until the period ends, then it stops. Undo with Resume." }),
    OP("subscriptions", "cancelNow", "Cancel Now", 3, "billing",
      { verb: "CANCEL", destructive: true,
        note: "Ends access immediately. No automatic refund is issued." }),
    OP("subscriptions", "resume", "Resume Subscription", 3, "billing", { verb: "RESUME" }),
    OP("subscriptions", "pauseCollection", "Pause Collection", 2, "billing",
      { verb: "PAUSE", note: "Invoices stop being collected; the subscription stays in place." }),
    OP("subscriptions", "resumeCollection", "Resume Collection", 2, "billing"),
  ],
  invoices: [
    OP("invoices", "createDraft", "Create Draft Invoice", 1, "billing", { fields: [
      F("customerId", "Customer ID", "text", { required: true }),
      F("description", "Description", "text"), metaF] }),
    OP("invoices", "updateDraft", "Edit Draft Invoice", 1, "billing",
      { fields: [F("description", "Description", "text"), metaF] }),
    OP("invoices", "addItem", "Add Invoice Item", 1, "billing", { fields: [
      amountF("Amount (USD)"), F("description", "Description", "text", { required: true })] }),
    OP("invoices", "removeItem", "Remove Invoice Item", 1, "billing", { fields: [
      F("itemId", "Invoice Item ID", "text", { required: true })] }),
    OP("invoices", "finalize", "Finalize Invoice", 3, "billing", { verb: "FINALIZE",
      note: "A finalized invoice can no longer be edited. It becomes open and payable." }),
    OP("invoices", "pay", "Pay Invoice", 3, "billing", { verb: "PAY", money: true,
      note: "Charges the customer's saved payment method for the amount due." }),
    OP("invoices", "send", "Send Invoice", 2, "billing", { verb: "SEND",
      note: "Emails the hosted invoice page to the customer. The URL is never stored here." }),
    OP("invoices", "void", "Void Invoice", 3, "billing", { verb: "VOID", destructive: true,
      note: "Voiding is permanent and cannot be undone." }),
    OP("invoices", "markUncollectible", "Mark Uncollectible", 2, "billing",
      { verb: "MARK", note: "Writes the invoice off as bad debt. It can still be paid later." }),
    OP("invoices", "deleteDraft", "Delete Draft Invoice", 3, "billing",
      { verb: "DELETE", destructive: true, note: "Only draft invoices can be deleted." }),
  ],
  checkoutSessions: [
    OP("checkoutSessions", "create", "Create Checkout Session", 2, "payments",
      { verb: "CREATE", fields: [
        F("priceId", "Price ID", "text", { required: true }),
        F("customerEmail", "Customer Email", "email"),
        F("mode", "Mode", "select", { options: ["subscription", "payment"], required: true }),
        F("successUrl", "Success URL (Where The Customer Lands After Paying)", "url",
          { required: true, defaultFromSettings: "checkoutSuccessUrl",
            help: "Prefilled from settings (stripe.admin.checkoutSuccessUrl). Edit it for this session if needed." })],
        note: "The checkout URL is shown once and never stored or audited. The success URL is explicit — never a silent homepage." }),
    OP("checkoutSessions", "expire", "Expire Session", 2, "payments",
      { verb: "EXPIRE", destructive: true,
        note: "An open session stops accepting payment immediately." }),
  ],
  paymentIntents: [
    OP("paymentIntents", "create", "Create Payment Intent", 1, "payments", { fields: [
      amountF("Amount (USD)"), F("customerId", "Customer ID", "text"), descF, metaF],
      note: "Created unconfirmed by default. The client secret is never shown or stored here." }),
    OP("paymentIntents", "updateMetadata", "Edit Payment Metadata", 1, "payments",
      { fields: [descF, metaF] }),
    OP("paymentIntents", "capture", "Capture Payment", 3, "payments",
      { verb: "CAPTURE", money: true, note: "Collects an authorized payment in full." }),
    OP("paymentIntents", "cancel", "Cancel Payment Intent", 2, "payments",
      { destructive: true,
        note: "Plain confirm: canceling collects no money. Capture and confirm move money, so those ask you to type the verb and exact amount." }),
    OP("paymentIntents", "confirm", "Confirm With Saved Method", 3, "payments",
      { verb: "CONFIRM", money: true, fields: [
        F("paymentMethodId", "Saved Payment Method ID", "text", { required: true })],
        note: "Only an already-attached payment method. Raw card entry never happens in Admin." }),
  ],
  charges: [
    OP("charges", "update", "Edit Charge", 1, "payments", { fields: [
      descF, F("receiptEmail", "Receipt Email", "email"), metaF] }),
    OP("charges", "capture", "Capture Charge", 3, "payments",
      { verb: "CAPTURE", money: true,
        note: "Collects an authorized charge in full." }),
  ],
  refunds: [
    OP("refunds", "create", "Create Refund", 3, "refunds",
      { verb: "REFUND", money: true, fields: [
        amountF("Refund Amount (USD)"),
        F("reason", "Reason", "select",
          { options: ["requested_by_customer", "duplicate", "fraudulent"] }),
        metaF],
        note: "Full or partial. Money returns to the original payment method." }),
    OP("refunds", "updateMetadata", "Edit Refund Metadata", 1, "refunds", { fields: [metaF] }),
    OP("refunds", "cancelPending", "Cancel Pending Refund", 2, "refunds",
      { verb: "CANCEL", destructive: true,
        note: "Only a refund still pending can be canceled." }),
  ],
  disputes: [
    OP("disputes", "saveEvidence", "Save Evidence Draft", 2, "disputes", { fields: [
      F("evidence", "Evidence Notes", "textarea", { required: true })],
      note: "Saved as a draft. Nothing is sent to the bank until you submit." }),
    OP("disputes", "submitEvidence", "Submit Evidence", 3, "disputes",
      { verb: "SUBMIT", fields: [
        F("evidence", "Evidence Notes", "textarea", { required: true })],
        note: "Submission is final. The bank decides; the amount stays held meanwhile." }),
    OP("disputes", "close", "Accept Dispute", 4, "disputes",
      { verb: "ACCEPT", destructive: true, money: true,
        note: "Accepting concedes the chargeback. The amount plus the dispute fee is lost." }),
    OP("disputes", "updateMetadata", "Edit Dispute Metadata", 1, "disputes",
      { fields: [metaF] }),
  ],
  payouts: [
    OP("payouts", "create", "Create Payout", 4, "payouts",
      { verb: "PAYOUT", money: true, fields: [amountF("Payout Amount (USD)"), metaF],
        note: "Manual-payout accounts only. On automatic payouts Stripe pays the bank on its own schedule and this stays disabled." }),
    OP("payouts", "cancelPending", "Cancel Pending Payout", 3, "payouts",
      { verb: "CANCEL", destructive: true,
        note: "Only a payout that has not left Stripe can be canceled." }),
    OP("payouts", "updateMetadata", "Edit Payout Metadata", 1, "payouts", { fields: [metaF] }),
  ],
  webhookEndpoints: [
    OP("webhookEndpoints", "create", "Create Webhook Endpoint", 4, "webhooks",
      { verb: "CREATE", fields: [
        F("url", "Endpoint URL", "url", { required: true }),
        F("enabledEvents", "Enabled Events (comma separated)", "textarea", { required: true })],
        note: "The signing secret is shown exactly once and never stored." }),
    OP("webhookEndpoints", "update", "Edit Webhook Endpoint", 3, "webhooks",
      { verb: "SAVE", fields: [
        F("url", "Endpoint URL", "url", { required: true }),
        F("enabledEvents", "Enabled Events (comma separated)", "textarea", { required: true })] }),
    OP("webhookEndpoints", "disable", "Disable Webhook Endpoint", 3, "webhooks",
      { verb: "DISABLE", destructive: true,
        note: "Stripe stops sending events here. Missed events are not replayed automatically." }),
    OP("webhookEndpoints", "enable", "Enable Webhook Endpoint", 3, "webhooks", { verb: "ENABLE" }),
    OP("webhookEndpoints", "delete", "Delete Webhook Endpoint", 4, "webhooks",
      { verb: "DELETE", destructive: true }),
  ],
  taxRates: [
    OP("taxRates", "create", "Create Tax Rate", 1, "catalog", { fields: [
      F("displayName", "Display Name", "text", { required: true }),
      F("percentage", "Percentage", "percent", { required: true }),
      F("jurisdiction", "Jurisdiction", "text"),
      F("inclusive", "Tax Inclusive", "checkbox"), activeF, metaF] }),
    OP("taxRates", "update", "Edit Tax Rate", 1, "catalog",
      { fields: [activeF, metaF],
        note: "Percentage and name are fixed at creation; archive and recreate to change them." }),
    OP("taxRates", "archive", "Archive Tax Rate", 2, "catalog",
      { verb: "ARCHIVE", destructive: true }),
  ],
  shippingRates: [
    OP("shippingRates", "create", "Create Shipping Rate", 1, "catalog", { fields: [
      F("displayName", "Display Name", "text", { required: true }),
      amountF("Amount (USD)"),
      F("deliveryEstimate", "Delivery Estimate", "text"), activeF, metaF] }),
    OP("shippingRates", "update", "Edit Shipping Rate", 1, "catalog",
      { fields: [activeF, metaF],
        note: "Amount is fixed at creation; archive and recreate to change it." }),
    OP("shippingRates", "archive", "Archive Shipping Rate", 2, "catalog",
      { verb: "ARCHIVE", destructive: true }),
  ],
  billingPortal: [
    OP("billingPortal", "update", "Edit Billing Portal", 2, "billing",
      { verb: "SAVE", fields: [
        F("headline", "Headline", "text"),
        F("privacyPolicyUrl", "Privacy Policy URL", "url"),
        F("termsUrl", "Terms URL", "url")],
        note: "What customers see when they manage their own membership." }),
  ],
};

export const opsFor = (resource) => CRUD_OPS[resource] || [];
export const findOp = (resource, op) =>
  opsFor(resource).find((o) => o.op === op) || null;

/* Fields visible for the current form values. A field with
   showWhen only appears (and only validates / submits) while its
   controlling field matches — e.g. coupon months when repeating. */
export function visibleFields(opDef, values) {
  const v = values || {};
  return ((opDef && opDef.fields) || []).filter((f) =>
    !f.showWhen || String(v[f.showWhen.field] ?? "") === f.showWhen.equals);
}

/* Row actions for one Payments row (Dec 31 gap). Payment-intent
   rows (pi_) get capture/cancel/confirm by status; charge rows
   (ch_) get charge capture while uncaptured. Capture/confirm are
   money-moving (typed verb + amount in the modal); cancel is a
   plain confirm. Edit targets the object the row actually is. */
export function paymentActionsFor(row) {
  const r = row || {};
  const id = String(r.id || "");
  const acts = [];
  if (id.startsWith("ch_")) {
    if (r.captured === false || r.status === "requires_capture"
      || r.status === "pending")
      acts.push({ resource: "charges", op: "capture", label: "Capture Charge" });
    if (r.status === "succeeded" && !r.refunded)
      acts.push({ resource: "refunds", op: "create", label: "Refund" });
    acts.push({ resource: "charges", op: "update", label: "Edit" });
    return acts;
  }
  if (r.status === "requires_capture")
    acts.push({ resource: "paymentIntents", op: "capture", label: "Capture" });
  if (r.status === "requires_confirmation"
    || r.status === "requires_payment_method")
    acts.push({ resource: "paymentIntents", op: "confirm", label: "Confirm" });
  if (["requires_capture", "requires_confirmation",
    "requires_payment_method", "requires_action"].includes(r.status))
    acts.push({ resource: "paymentIntents", op: "cancel", label: "Cancel" });
  if (r.status === "succeeded" && !r.refunded)
    acts.push({ resource: "refunds", op: "create", label: "Refund" });
  acts.push({ resource: "paymentIntents", op: "updateMetadata", label: "Edit" });
  return acts;
}

export const isHttpsUrl = (raw) => {
  try {
    const u = new URL(String(raw || "").trim());
    return u.protocol === "https:" && !!u.hostname;
  } catch { return false; }
};

// Honest copy where the Stripe API cannot do the thing. Shown in UI.
/** @type {Record<string, string>} */
export const API_NO_DELETE = {
  prices: "Prices cannot be deleted in Stripe. Archive a price to stop new sales, or clone it at a new amount.",
  paymentLinks: "Payment links cannot be deleted in Stripe. Deactivate a link to stop its buy page.",
  promotionCodes: "Promotion codes cannot be deleted in Stripe. Deactivate a code to stop redemptions.",
  charges: "Charges cannot be created directly — that API is deprecated. Create a payment intent instead.",
  disputes: "Disputes cannot be created here; they arrive from the customer's bank. Respond with evidence, or accept.",
  payouts: "Payouts cannot be reversed outside Connect. Cancel a pending payout before it leaves Stripe instead.",
  overview: "Overview and balance are read-only by nature. Money moves through the other subsections.",
  events: "Events are read-only by nature: they are Stripe's record of what already happened.",
  reconciliation: "Reconciliation alerts are read-only here. Refresh to re-sync; founding-member link and unlink are a documented follow-up.",
};

const GATE_LABEL = {
  catalog: "Catalog", customers: "Customers", billing: "Billing",
  payments: "Payments", refunds: "Refunds", disputes: "Disputes",
  payouts: "Payouts", webhooks: "Webhooks",
};

export function gateAllows(writeGates, opDef, params) {
  if (!opDef) return { allowed: false, reason: "Unknown action." };
  const g = { ...DEFAULT_WRITE_GATES, ...(writeGates || {}) };
  if (!g.enabled) return { allowed: false,
    reason: "Writes are off in settings (stripe.admin.writes.enabled). Turn the gate on to allow changes." };
  if (opDef.gate && g[opDef.gate] === false) return { allowed: false,
    reason: (GATE_LABEL[opDef.gate] || opDef.gate)
      + " writes are off in settings (stripe.admin.writes." + opDef.gate + ")." };
  if (opDef.destructive && g.destructive === false) return { allowed: false,
    reason: "Destructive writes are off in settings (stripe.admin.writes.destructive)." };
  const cents = params && (params.amountCents != null ? params.amountCents
    : params.amount != null ? Math.round(Number(params.amount) * 100) : null);
  if (opDef.resource === "refunds" && g.maxRefundCents != null
    && cents != null && cents > g.maxRefundCents) return { allowed: false,
    reason: "Amount is above the settings refund cap of "
      + formatMoney(g.maxRefundCents, "usd") + "." };
  if (opDef.resource === "payouts" && opDef.op === "create"
    && g.maxPayoutCents != null && cents != null && cents > g.maxPayoutCents)
    return { allowed: false, reason: "Amount is above the settings payout cap of "
      + formatMoney(g.maxPayoutCents, "usd") + "." };
  return { allowed: true, reason: null };
}

export function validateCrudForm(opDef, values) {
  const errors = {};
  const v = values || {};
  for (const f of visibleFields(opDef, v)) {
    const raw = v[f.name];
    const empty = raw === undefined || raw === null || String(raw).trim() === "";
    if (f.required && f.type !== "checkbox" && empty) {
      errors[f.name] = f.label + " is required."; continue;
    }
    if (empty) continue;
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw).trim()))
      errors[f.name] = "Enter a valid email address.";
    if (f.type === "url" && !isHttpsUrl(raw))
      errors[f.name] = "Enter a valid https:// URL.";
    if (f.type === "money" && !(Number(raw) > 0))
      errors[f.name] = "Enter an amount above $0.00.";
    if (f.type === "percent" && !(Number(raw) > 0 && Number(raw) <= 100))
      errors[f.name] = "Enter a percent between 0 and 100.";
    if (f.type === "number" && !(Number(raw) >= 0))
      errors[f.name] = "Enter a number, 0 or more.";
  }
  if (opDef && opDef.resource === "coupons" && opDef.op === "create"
    && v.duration === "repeating") {
    const months = Number(v.durationInMonths);
    if (!Number.isInteger(months) || months <= 0)
      errors.durationInMonths =
        "Duration In Months is required for a repeating coupon — a whole number, 1 or more.";
  }
  if (opDef && (opDef.fields || []).some((f) => f.type === "items")) {
    const items = Array.isArray(v.items) ? v.items : [];
    const live = items.filter((i) => i && !i.deleted);
    if (!live.length)
      errors.items = "Keep at least one subscription item.";
    else if (live.some((i) => !String(i.priceId || "").trim()))
      errors.items = "Every subscription item needs a Price ID.";
    else if (live.some((i) => !Number.isInteger(Number(i.quantity))
      || Number(i.quantity) <= 0))
      errors.items = "Every subscription item needs a whole-number quantity, 1 or more.";
  }
  if (opDef && opDef.resource === "coupons" && opDef.op === "create") {
    const pct = String(v.percentOff || "").trim();
    const amt = String(v.amountOff || "").trim();
    if (!pct && !amt) errors.percentOff = "Set percent off or amount off.";
    if (pct && amt) errors.amountOff = "Set percent off or amount off, not both.";
  }
  return errors;
}

// Form defaults from a row (money cents -> dollars string).
// settings supplies defaultFromSettings fields (checkout success
// URL); a single-item subscription row seeds one editable item.
export function defaultValues(opDef, row, settings) {
  const out = {};
  const cfg = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  for (const f of (opDef && opDef.fields) || []) {
    if (f.type === "items") {
      const items = row && Array.isArray(row.items) && row.items.length
        ? row.items.map((i) => ({ ...(i.id ? { id: i.id } : {}),
            priceId: i.priceId || i.price || "",
            quantity: i.quantity == null ? 1 : i.quantity }))
        : [{ priceId: (row && (row.priceId || row.price)) || "",
            quantity: row && row.quantity != null ? row.quantity : 1 }];
      out[f.name] = items;
      continue;
    }
    const raw = row && row[f.from || f.name] !== undefined
      ? row[f.from || f.name]
      : f.defaultFromSettings ? cfg[f.defaultFromSettings] : undefined;
    if (f.type === "checkbox") out[f.name] = raw === undefined ? true : !!raw;
    else if (f.type === "money") out[f.name] = raw == null ? "" : (Number(raw) / 100).toFixed(2);
    else if (f.type === "select") out[f.name] = raw == null
      ? (f.options && f.options[0]) || "" : String(raw);
    else out[f.name] = raw == null ? "" : String(raw);
  }
  return out;
}

// Intent params: money fields become integer cents, numbers numeric.
export function paramsFromValues(opDef, values) {
  const params = {};
  for (const f of visibleFields(opDef, values)) {
    const raw = (values || {})[f.name];
    if (f.type === "items") {
      const items = (Array.isArray(raw) ? raw : [])
        .filter((i) => i && (i.deleted ? i.id : String(i.priceId || "").trim()))
        .map((i) => i.deleted
          ? { id: i.id, deleted: true }
          : { ...(i.id ? { id: i.id } : {}),
              priceId: String(i.priceId).trim(),
              quantity: Number(i.quantity) });
      if (items.length) params[f.name] = items;
      continue;
    }
    if (raw === undefined || raw === null || String(raw).trim() === "") continue;
    if (f.type === "money") params[f.name + "Cents"] = Math.round(Number(raw) * 100);
    else if (f.type === "number" || f.type === "percent") params[f.name] = Number(raw);
    else if (f.type === "checkbox") params[f.name] = !!raw;
    else params[f.name] = String(raw).trim();
  }
  return params;
}

const previewValue = (f, raw) => {
  if (f.type === "items") {
    const items = (Array.isArray(raw) ? raw : []).filter((i) => i && !i.deleted);
    return items.length
      ? items.map((i) => (i.priceId || "—") + " ×" + (i.quantity ?? 1)).join("; ")
      : "—";
  }
  if (raw === undefined || raw === null || String(raw).trim() === "") return "—";
  if (f.type === "money") return formatMoney(Math.round(Number(raw) * 100), "usd");
  if (f.type === "checkbox") return raw ? "Yes" : "No";
  if (f.type === "percent") return String(raw) + "%";
  return String(raw);
};

export function changePreview(opDef, before, after) {
  return visibleFields(opDef, after || before).map((f) => {
    const b = previewValue(f, before ? before[f.name] : undefined);
    const a = previewValue(f, after ? after[f.name] : undefined);
    return { field: f.name, label: f.label, before: b, after: a, changed: b !== a };
  });
}

export function confirmationMatches(opDef, typed, amountCents) {
  if (!opDef) return false;
  const t = typed || {};
  if (opDef.verb && String(t.verb || "") !== opDef.verb) return false;
  if (opDef.money) {
    if (t.amount === undefined || String(t.amount).trim() === "") return false;
    if (amountCents != null
      && Math.round(Number(t.amount) * 100) !== Math.round(amountCents)) return false;
  }
  return true;
}

// Simulated CRUD for Storybook/preview sample data. Pure: input data
// is never mutated. Once-only values (webhook secret, checkout URL)
// are returned in result.once and never written into data.
const COLLECTION = {
  products: "products", paymentLinks: "paymentLinks", coupons: "coupons",
  promotionCodes: "promotionCodes", customers: "customers",
  subscriptions: "subscriptions", invoices: "invoices",
  checkoutSessions: "sessions", paymentIntents: "payments",
  charges: "payments", refunds: "refunds", disputes: "disputes",
  payouts: "payouts", taxRates: "taxRates", shippingRates: "shippingRates",
};
const ID_PREFIX = {
  products: "prod", prices: "price", paymentLinks: "plink", coupons: "coupon",
  promotionCodes: "promo", customers: "cus", subscriptions: "sub",
  invoices: "in", checkoutSessions: "cs", paymentIntents: "pi",
  refunds: "re", disputes: "dp", payouts: "po", webhookEndpoints: "we",
  taxRates: "txr", shippingRates: "shr",
};
const LINK_FOR = {
  products: "products", prices: "products", paymentLinks: "paymentLinks",
  coupons: "coupons", promotionCodes: "coupons", customers: "customers",
  subscriptions: "subscriptions", invoices: "invoices",
  checkoutSessions: "payments", paymentIntents: "payments",
  charges: "payments", refunds: "payments", disputes: "disputes",
  payouts: "payouts", webhookEndpoints: "webhooks", taxRates: "products",
  shippingRates: "products", billingPortal: "home",
};

export function applySimulatedCrud(data, intent) {
  const d = JSON.parse(JSON.stringify(data || {}));
  const { resource, op, id } = intent || {};
  const params = { ...((intent && intent.params) || {}) };
  const opDef = findOp(resource, op);
  const label = opDef ? opDef.label : "Change";
  const cents = params.amountCents != null ? params.amountCents
    : params.amount != null ? Math.round(Number(params.amount) * 100) : null;
  if (cents != null) params.amount = cents;
  delete params.amountCents; delete params.amountOffCents;
  if (params.amountOff == null && intent && intent.params
    && intent.params.amountOffCents != null)
    params.amountOff = intent.params.amountOffCents;
  const dashboardUrl = DASHBOARD_LINKS[LINK_FOR[resource] || "home"];
  const done = (message, extra) => ({
    data: d,
    result: { ok: true, simulated: true, message, dashboardUrl, ...(extra || {}) },
  });

  if (resource === "billingPortal") {
    d.connection = d.connection || {};
    d.connection.billingPortal = { ...(d.connection.billingPortal || {}), ...params };
    return done("Billing portal updated (simulated).");
  }
  if (resource === "webhookEndpoints") {
    d.webhooks = d.webhooks || { endpoints: [], d1: {} };
    const rows = d.webhooks.endpoints || (d.webhooks.endpoints = []);
    if (op === "create") {
      const row = { id: "we_sample_new" + (rows.length + 1), url: params.url,
        status: "enabled",
        enabledEvents: String(params.enabledEvents || "").split(",").map((s) => s.trim()).filter(Boolean) };
      rows.unshift(row);
      return done("Webhook endpoint created (simulated).", { id: row.id,
        once: { label: "Signing Secret — Shown Once, Never Stored",
          value: "whsec_sample_once_only_not_a_real_secret" } });
    }
    const row = rows.find((r) => r.id === id);
    if (op === "delete") d.webhooks.endpoints = rows.filter((r) => r.id !== id);
    else if (row && op === "disable") row.status = "disabled";
    else if (row && op === "enable") row.status = "enabled";
    else if (row) Object.assign(row, params,
      { enabledEvents: String(params.enabledEvents || "").split(",").map((s) => s.trim()).filter(Boolean) });
    return done(label + " done (simulated).", { id });
  }
  if (resource === "prices") {
    const products = d.products || [];
    if (op === "create" || op === "clone") {
      const host = products.find((p) => p.id === params.productId)
        || products.find((p) => (p.prices || []).some((x) => x.id === id))
        || products[0];
      const price = { id: "price_sample_new" + ((host && host.prices.length) + 1 || 1),
        amount: cents, currency: "usd",
        interval: params.interval === "one-time" ? null : params.interval || null,
        nickname: params.nickname || null, active: true };
      if (host) host.prices = [price, ...(host.prices || [])];
      return done("Price created (simulated).", { id: price.id });
    }
    for (const p of products) for (const x of p.prices || []) {
      if (x.id !== id) continue;
      if (op === "archive") x.active = false;
      else if (op === "reactivate") x.active = true;
      else Object.assign(x, params);
    }
    return done(label + " done (simulated).", { id });
  }

  const key = COLLECTION[resource];
  if (!key) return done(label + " done (simulated).", { id });
  const rows = d[key] || (d[key] = []);
  const row = rows.find((r) => r.id === id);

  if (op === "create" || op === "createDraft") {
    const newId = (ID_PREFIX[resource] || "obj") + "_sample_new" + (rows.length + 1);
    const base = { id: newId, created: d.fetchedAt || null, currency: "usd",
      dashboardUrl, ...params };
    if (resource === "products") Object.assign(base, { prices: [], active: params.active !== false });
    if (resource === "customers") Object.assign(base,
      { subscriptions: 0, totalSpent: 0, delinquent: false, paymentMethods: [] });
    if (resource === "subscriptions") Object.assign(base, { status: "active",
      customerEmail: params.customerId || null, productName: params.priceId || null,
      priceAmount: null, interval: "month", cancelAtPeriodEnd: false });
    if (resource === "invoices") Object.assign(base, { status: "draft",
      amountDue: cents || 0, amountPaid: 0, customerEmail: params.customerId || null });
    if (resource === "checkoutSessions") Object.assign(base, { status: "open",
      paymentStatus: "unpaid", mode: params.mode || "subscription",
      amountTotal: null, customerEmail: params.customerEmail || null,
      productName: params.priceId || null, expiresAt: (d.fetchedAt || 0) + 86400 });
    if (resource === "paymentIntents") Object.assign(base, { status: "requires_payment_method",
      amount: cents, refunded: false, customerEmail: params.customerId || null });
    if (resource === "refunds") Object.assign(base, { status: "pending", amount: cents });
    if (resource === "payouts") Object.assign(base, { status: "pending", amount: cents,
      arrivalDate: (d.fetchedAt || 0) + 2 * 86400 });
    if (resource === "coupons") Object.assign(base, { valid: true, timesRedeemed: 0,
      percentOff: params.percentOff != null ? params.percentOff : null,
      amountOff: params.amountOff != null ? params.amountOff : null });
    if (resource === "promotionCodes") Object.assign(base, { active: params.active !== false,
      timesRedeemed: 0, couponName: params.couponId || null });
    if (resource === "paymentLinks") Object.assign(base, { active: true,
      productName: params.priceId || null, amount: null, url: null,
      sessionsOpened: 0, sessionsComplete: 0, sessionsPaid: 0, conversionPct: 0, revenue: 0 });
    if (resource === "taxRates" || resource === "shippingRates")
      Object.assign(base, { active: params.active !== false });
    rows.unshift(base);
    if (resource === "checkoutSessions") return done(
      "Checkout session created (simulated).", { id: newId,
        once: { label: "Checkout URL — Shown Once, Never Stored",
          value: "https://checkout.stripe.com/sample-session-url" } });
    return done(label.replace(/^Create /, "") + " created (simulated).", { id: newId });
  }

  if (!row && op !== "delete" && op !== "deleteDraft")
    return done(label + " done (simulated).", { id });
  const remove = () => { d[key] = rows.filter((r) => r.id !== id); };
  switch (op) {
    case "delete": case "deleteDraft": remove(); break;
    case "archive": case "deactivate": row.active = false; break;
    case "reactivate": row.active = true; if (row.status === "canceled") row.status = "active"; break;
    case "detachPaymentMethod":
      row.paymentMethods = (row.paymentMethods || [])
        .filter((m) => m.id !== params.paymentMethodId); break;
    case "cancelAtPeriodEnd": row.cancelAtPeriodEnd = true; break;
    case "cancelNow": row.status = "canceled"; row.cancelAtPeriodEnd = false; break;
    case "resume": row.cancelAtPeriodEnd = false; row.status = "active"; break;
    case "pauseCollection": row.collectionPaused = true; break;
    case "resumeCollection": row.collectionPaused = false; break;
    case "addItem": row.amountDue = (row.amountDue || 0) + (cents || 0); break;
    case "removeItem": row.amountDue = Math.max(0, (row.amountDue || 0) - (cents || 0)); break;
    case "finalize": row.status = "open"; break;
    case "pay": row.status = "paid"; row.amountPaid = row.amountDue; break;
    case "send": if (row.status === "draft") row.status = "open"; break;
    case "void": row.status = "void"; break;
    case "markUncollectible": row.status = "uncollectible"; break;
    case "expire": row.status = "expired"; break;
    case "capture": row.status = "succeeded"; row.captured = true; break;
    case "confirm": row.status = "succeeded"; break;
    case "cancel": row.status = "canceled"; break;
    case "cancelPending": row.status = "canceled"; break;
    case "saveEvidence": row.evidenceSaved = true; break;
    case "submitEvidence": row.status = "under_review"; break;
    case "close": row.status = "lost"; break;
    case "update":
      Object.assign(row, params);
      if (resource === "subscriptions" && Array.isArray(params.items))
        row.items = params.items.filter((i) => !i.deleted)
          .map((i) => ({ ...(i.id ? { id: i.id } : {}),
            priceId: i.priceId, quantity: i.quantity }));
      break;
    default: Object.assign(row, params);
  }
  return done(label + " done (simulated).", { id });
}
