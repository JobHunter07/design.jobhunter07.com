import React, { useMemo, useState } from "react";
import {
  SUBSECTIONS, DEFAULT_SETTINGS, DASHBOARD_LINKS, formatMoney,
  formatWhenET, statusLabel, funnel, filterSessions, toCsv,
} from "./stripeSection.js";
import "./stripe-section.css";

/* Admin > Stripe (read-only). Plain JSX + CSS, no MUI, so the same
   trio runs in design Storybook (React 19) and Admin (React 18).
   Data comes from the Worker bundle (contract.md); every number is
   API data, an em dash, or an honest empty state. No Stripe writes:
   actions here are refresh, filter, copy an ID, export CSV, and
   direct links into the Stripe Dashboard. */

const GOOD = ["paid", "succeeded", "active", "complete", "enabled", "valid", "in_transit"];
const WARN = ["past_due", "failed", "needs_response", "unpaid", "open", "delinquent",
  "canceled", "expired", "incomplete", "uncollectible", "warning", "critical"];
const chipTone = (s) => (GOOD.includes(s) ? " sts-chip-good"
  : WARN.includes(s) ? " sts-chip-warn" : "");
const Chip = ({ value }) => (
  <span className={"sts-chip" + chipTone(value)}>{statusLabel(value)}</span>
);
const Ext = ({ href, children }) => (href ? (
  <a className="sts-link" href={href} target="_blank" rel="noreferrer">{children}</a>
) : "—");
const Empty = ({ title, children }) => (
  <div className="sts-empty"><strong>{title}</strong>{children}</div>
);
function CopyId({ id }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="sts-btn sts-btn-quiet" onClick={() => {
      if (navigator.clipboard) navigator.clipboard.writeText(id).catch(() => {});
      setDone(true);
    }}>{done ? "Copied" : "Copy ID"}</button>
  );
}
const RowActions = ({ id, dashboardUrl }) => (
  <span className="sts-rowactions">
    <CopyId id={id} />
    {dashboardUrl && <a className="sts-btn sts-btn-quiet" href={dashboardUrl}
      target="_blank" rel="noreferrer">Open in Stripe</a>}
  </span>
);
/* Generic table; on phone CSS stacks each row into a card. */
function Table({ columns, rows, rowKey, alertRow }) {
  return (
    <div className="sts-tablewrap"><table className="sts-table">
      <thead><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={rowKey(r)} className={alertRow && alertRow(r) ? "is-alert" : undefined}>
          {columns.map((c) => (
            <td key={c.label} data-label={c.label}
              className={c.noLabel ? "sts-nolabel" : undefined}>{c.render(r)}</td>
          ))}
        </tr>
      ))}</tbody>
    </table></div>
  );
}
const Stat = ({ label, value, sub }) => (
  <div className="sts-card">
    <p className="sts-stat-label">{label}</p>
    <div className="sts-stat-value">{value}</div>
    {sub && <p className="sts-stat-sub">{sub}</p>}
  </div>
);
const productLabel = (r) => (r.productName || "—")
  + (r.cohort && !(r.productName || "").includes(r.cohort) ? " · " + r.cohort : "");
const SectionHead = ({ title, lede, link }) => (
  <>
    <h2>{title}</h2>
    <p className="sts-lede">{lede}
      {link && <> <Ext href={link}>Open in Stripe</Ext>.</>}</p>
  </>
);

export default function StripeSection({
  data = null, state = "ready", initialSection = "overview",
  onRefresh, onSectionChange, settings,
} = {}) {
  const cfg = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  const [section, setSection] = useState(
    SUBSECTIONS.some((s) => s.id === initialSection) ? initialSection : "overview");
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [search, setSearch] = useState("");
  const d = data || {};
  const ov = d.overview || null;
  const sessions = useMemo(
    () => filterSessions(d.sessions || [], { status, paymentStatus, search }),
    [d.sessions, status, paymentStatus, search]);

  const pick = (id) => { setSection(id); if (onSectionChange) onSectionChange(id); };
  const page = (rows) => (rows || []).slice(0, cfg.pageSize);
  const moreNote = (rows, key) => (
    <p className="sts-small">Showing {Math.min((rows || []).length, cfg.pageSize)} of {(rows || []).length}
      {d.hasMore && d.hasMore[key] ? " — more are available in Stripe." : "."}</p>
  );
  const counts = {
    sessions: (d.sessions || []).filter((s) => s.status === "open").length,
    subscriptions: ov ? ov.subscriptions.pastDue : 0,
    disputes: (d.disputes || []).length,
  };

  if (state === "loading") return (
    <section className="sts" aria-busy="true">
      <h2>Stripe</h2><p className="sts-lede">Loading your Stripe numbers…</p>
      <div className="sts-skeleton" /><div className="sts-skeleton" /><div className="sts-skeleton" />
    </section>
  );
  if (state === "error") return (
    <section className="sts">
      <h2>Stripe</h2>
      <div className="sts-error" role="alert">
        <h3>Stripe Numbers Could Not Load</h3>
        <p>{(d.error && d.error.message) || "Something went wrong reaching Stripe. Nothing was changed — this view only reads."}</p>
        {onRefresh && <button type="button" className="sts-btn sts-btn-primary"
          onClick={onRefresh}>Try Again</button>}
      </div>
    </section>
  );

  const notConnected = state === "not-connected" || d.connected === false;
  const links = (d.connection && d.connection.dashboardLinks) || DASHBOARD_LINKS;
  const f = funnel(ov && ov.funnel);
  const expiring = (s) => s.status === "open" && s.expiresAt && d.fetchedAt
    && s.expiresAt - d.fetchedAt <= cfg.expiryWarningHours * 3600;

  const overview = !ov ? (
    <Empty title="No Stripe Numbers Yet">
      Connect Stripe first, then your balance, sales and funnel will show here.
    </Empty>
  ) : (
    <>
      <SectionHead title="Overview" link={links.home}
        lede={"The last " + cfg.defaultRangeDays + " days at a glance. Read-only — changes happen in Stripe, never here."} />
      {(d.reconciliation && d.reconciliation.alerts || []).map((a, i) => (
        <div key={i} className={"sts-alert" + (a.severity === "info" ? " sts-alert-info" : "")}
          role="alert">{a.message} {a.link && <Ext href={a.link}>Open in Stripe</Ext>}</div>
      ))}
      <div className={"sts-card" + (ov.firstSale && ov.firstSale.done ? " sts-first-sale" : "")}>
        <h3>{ov.firstSale && ov.firstSale.done ? "First Sale Done" : "First Sale Still Ahead"}</h3>
        <p>{ov.firstSale && ov.firstSale.done
          ? "First paid sale: " + formatMoney(ov.firstSale.amount, ov.firstSale.currency)
            + " on " + formatWhenET(ov.firstSale.at) + "."
          : "No payments yet. When the first sale lands, it will be celebrated here — and the sale song will play."}</p>
      </div>
      <div className="sts-grid">
        <Stat label="Balance Available" value={formatMoney(ov.balanceAvailable, ov.currency)}
          sub={formatMoney(ov.balancePending, ov.currency) + " pending"} />
        <Stat label="Gross" value={formatMoney(ov.gross, ov.currency)}
          sub={"Fees " + formatMoney(ov.fees, ov.currency) + " · Net " + formatMoney(ov.net, ov.currency)} />
        <Stat label="Monthly Recurring Revenue" value={formatMoney(ov.mrr, ov.currency)}
          sub={formatMoney(ov.mrrTrialing, ov.currency) + " more in trial"} />
        <Stat label="Customers" value={ov.customers}
          sub={ov.payments.succeeded + " payments succeeded · " + ov.payments.failed + " failed"} />
        <Stat label="Active Subscriptions" value={ov.subscriptions.active}
          sub={ov.subscriptions.trialing + " trialing · " + ov.subscriptions.pastDue
            + " past due · " + ov.subscriptions.canceled + " canceled"} />
        <Stat label="Open Sessions Expiring Soon" value={ov.openExpiringSoon}
          sub={"Within " + cfg.expiryWarningHours + " hours"} />
      </div>
      <div className="sts-card">
        <h3>Checkout Funnel</h3>
        <div className="sts-funnel">
          <div className="sts-funnel-step"><strong>{f.opened}</strong>Opened</div>
          <div className="sts-funnel-step"><strong>{f.complete}</strong>Complete</div>
          <div className="sts-funnel-step"><strong>{f.paid}</strong>Paid</div>
        </div>
        <p className="sts-meta">Opened to complete: {f.completePct}%</p>
        <div className="sts-bar"><span style={{ width: Math.min(100, f.completePct) + "%" }} /></div>
        <p className="sts-meta">Opened to paid (conversion): {f.conversionPct}%</p>
        <div className="sts-bar sts-bar-accent"><span style={{ width: Math.min(100, f.conversionPct) + "%" }} /></div>
        {f.paid === 0 && <p>No paid checkouts yet — opened sessions that never paid are listed under Checkout Sessions.</p>}
      </div>
    </>
  );

  const exportCsv = () => {
    const cols = ["id", "status", "paymentStatus", "mode", "amountTotal", "currency",
      "customerEmail", "productName", "cohort", "created", "expiresAt"];
    const blob = new Blob([toCsv(sessions, cols)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "stripe-sessions.csv"; a.click();
    URL.revokeObjectURL(a.href);
  };

  const sessionsView = (
    <>
      <SectionHead title="Checkout Sessions" link={links.payments}
        lede="Every checkout someone opened, paid or not. Open sessions expire on their own — nothing to chase here." />
      <div className="sts-toolbar">
        <label className="sts-field">Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All Statuses</option><option value="open">Open</option>
            <option value="complete">Complete</option><option value="expired">Expired</option>
          </select></label>
        <label className="sts-field">Payment Status
          <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
            <option value="all">All Payment Statuses</option><option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="no_payment_required">No Payment Required</option>
          </select></label>
        <label className="sts-field sts-field-grow">Search
          <input type="search" value={search} placeholder="Email, product, cohort or ID"
            onChange={(e) => setSearch(e.target.value)} /></label>
        <button type="button" className="sts-btn sts-btn-sage" onClick={exportCsv}
          disabled={!sessions.length}>Export CSV</button>
      </div>
      {!sessions.length
        ? <Empty title="No Checkout Sessions Match">Try a different filter, or wait for the next checkout to open.</Empty>
        : <><Table rows={page(sessions)} rowKey={(r) => r.id} alertRow={expiring} columns={[
          { label: "Session", render: (r) => <span className="sts-id">{r.id}</span> },
          { label: "Status", render: (r) => <><Chip value={r.status} /> <Chip value={r.paymentStatus} />
            {expiring(r) && <span className="sts-chip sts-chip-warn">Expiring Soon</span>}</> },
          { label: "Amount", render: (r) => formatMoney(r.amountTotal, r.currency) },
          { label: "Customer", render: (r) => r.customerEmail || "—" },
          { label: "Product", render: (r) => productLabel(r) },
          { label: "Opened", render: (r) => formatWhenET(r.created) },
          { label: "Expires", render: (r) => formatWhenET(r.expiresAt) },
          { label: "Actions", noLabel: true, render: (r) => <RowActions id={r.id} dashboardUrl={r.dashboardUrl} /> },
        ]} />{moreNote(sessions, "sessions")}</>}
    </>
  );

  const simple = (title, lede, link, rows, emptyTitle, emptyBody, columns, key) => (
    <>
      <SectionHead title={title} lede={lede} link={link} />
      {!(rows || []).length
        ? <Empty title={emptyTitle}>{emptyBody}</Empty>
        : <><Table rows={page(rows)} rowKey={(r) => r.id} columns={columns} />{moreNote(rows, key)}</>}
    </>
  );
  const actionsCol = { label: "Actions", noLabel: true,
    render: (r) => <RowActions id={r.id} dashboardUrl={r.dashboardUrl} /> };

  const views = {
    overview,
    sessions: sessionsView,
    payments: simple("Payments", "Charges that reached Stripe, succeeded or failed.", links.payments,
      d.payments, "No Payments Yet", "When someone pays, the charge, fee and net will show here.",
      [
        { label: "Payment", render: (r) => <span className="sts-id">{r.id}</span> },
        { label: "Status", render: (r) => <><Chip value={r.status} />{r.refunded && <> <Chip value="refunded" /></>}</> },
        { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
        { label: "Fee / Net", render: (r) => formatMoney(r.fee, r.currency) + " / " + formatMoney(r.net, r.currency) },
        { label: "Customer", render: (r) => r.customerEmail || "—" },
        { label: "Description", render: (r) => r.description || r.failureMessage || "—" },
        { label: "When", render: (r) => formatWhenET(r.created) },
        actionsCol,
      ], "payments"),
    subscriptions: simple("Subscriptions", "Who is paying monthly, trialing, past due or canceled.", links.subscriptions,
      d.subscriptions, "No Subscriptions Yet", "Founding Members will appear here once someone subscribes.",
      [
        { label: "Subscription", render: (r) => <span className="sts-id">{r.id}</span> },
        { label: "Status", render: (r) => <Chip value={r.status} /> },
        { label: "Customer", render: (r) => r.customerEmail || "—" },
        { label: "Product", render: (r) => productLabel(r) },
        { label: "Price", render: (r) => formatMoney(r.priceAmount, r.currency) + (r.interval ? " / " + r.interval : "") },
        { label: "Trial Ends", render: (r) => formatWhenET(r.trialEnd) },
        { label: "Period Ends", render: (r) => formatWhenET(r.currentPeriodEnd)
          + (r.cancelAtPeriodEnd ? " (cancels then)" : "") },
        actionsCol,
      ], "subscriptions"),
    customers: simple("Customers", "People Stripe knows about, and what they have spent.", links.customers,
      d.customers, "No Customers Yet", "Customers are created when someone checks out.",
      [
        { label: "Customer", render: (r) => <>{r.name || "—"}<br /><span className="sts-meta">{r.email || "—"}</span></> },
        { label: "Subscriptions", render: (r) => r.subscriptions },
        { label: "Total Spent", render: (r) => formatMoney(r.totalSpent, r.currency) },
        { label: "Standing", render: (r) => r.delinquent
          ? <Chip value="delinquent" /> : <Chip value="active" /> },
        { label: "Since", render: (r) => formatWhenET(r.created) },
        actionsCol,
      ], "customers"),
    products: (
      <>
        <SectionHead title="Products, Prices & Payment Links" link={links.products}
          lede="What is for sale, at what price, and how each payment link converts." />
        <h3>Products And Prices</h3>
        {!(d.products || []).length
          ? <Empty title="No Products Yet">Products created in Stripe will show here.</Empty>
          : <Table rows={d.products} rowKey={(r) => r.id} columns={[
            { label: "Product", render: (r) => r.name },
            { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
            { label: "Prices", render: (r) => (r.prices || []).map((p) =>
              formatMoney(p.amount, p.currency) + (p.interval ? " / " + p.interval : " one-time")).join(", ") || "—" },
            actionsCol,
          ]} />}
        <h3>Payment Links</h3>
        {!(d.paymentLinks || []).length
          ? <Empty title="No Payment Links Yet">Payment links created in Stripe will show here.</Empty>
          : <Table rows={d.paymentLinks} rowKey={(r) => r.id} columns={[
            { label: "Link", render: (r) => <>{r.productName || "—"}<br />
              <span className="sts-id">{r.id}</span></> },
            { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
            { label: "Funnel", render: (r) => r.sessionsOpened + " opened · "
              + r.sessionsComplete + " complete · " + r.sessionsPaid + " paid" },
            { label: "Conversion", render: (r) => (r.conversionPct ?? "—") + "%" },
            { label: "Revenue", render: (r) => formatMoney(r.revenue, r.currency) },
            { label: "Actions", noLabel: true, render: (r) => (
              <span className="sts-rowactions"><CopyId id={r.id} />
                <Ext href={r.url}>Buy Page</Ext>
                {r.dashboardUrl && <a className="sts-btn sts-btn-quiet" href={r.dashboardUrl}
                  target="_blank" rel="noreferrer">Open in Stripe</a>}</span>) },
          ]} />}
      </>
    ),
    coupons: (
      <>
        <SectionHead title="Coupons & Promotion Codes" link={links.coupons}
          lede="Discounts that exist in Stripe and how often they have been used." />
        <h3>Coupons</h3>
        {!(d.coupons || []).length
          ? <Empty title="No Coupons Yet">Coupons created in Stripe will show here.</Empty>
          : <Table rows={d.coupons} rowKey={(r) => r.id} columns={[
            { label: "Coupon", render: (r) => <>{r.name || r.id}<br /><span className="sts-id">{r.id}</span></> },
            { label: "Discount", render: (r) => r.percentOff != null ? r.percentOff + "% off"
              : formatMoney(r.amountOff, r.currency) + " off" },
            { label: "Redeemed", render: (r) => r.timesRedeemed
              + (r.maxRedemptions ? " of " + r.maxRedemptions : "") },
            { label: "Redeem By", render: (r) => formatWhenET(r.redeemBy) },
            { label: "Valid", render: (r) => r.valid ? <Chip value="valid" /> : <Chip value="expired" /> },
            { label: "Actions", noLabel: true, render: (r) => <CopyId id={r.id} /> },
          ]} />}
        <h3>Promotion Codes</h3>
        {!(d.promotionCodes || []).length
          ? <Empty title="No Promotion Codes Yet">Codes customers can type at checkout will show here.</Empty>
          : <Table rows={d.promotionCodes} rowKey={(r) => r.id} columns={[
            { label: "Code", render: (r) => <span className="sts-id">{r.code}</span> },
            { label: "Coupon", render: (r) => r.couponName || "—" },
            { label: "Redeemed", render: (r) => r.timesRedeemed
              + (r.maxRedemptions ? " of " + r.maxRedemptions : "") },
            { label: "Expires", render: (r) => formatWhenET(r.expiresAt) },
            { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
            { label: "Actions", noLabel: true, render: (r) => <CopyId id={r.id} /> },
          ]} />}
      </>
    ),
    invoices: simple("Invoices", "Bills Stripe sent for subscriptions, paid or still open.", links.invoices,
      d.invoices, "No Invoices Yet", "Invoices appear once subscriptions start billing.",
      [
        { label: "Invoice", render: (r) => <span className="sts-id">{r.id}</span> },
        { label: "Status", render: (r) => <Chip value={r.status} /> },
        { label: "Due / Paid", render: (r) => formatMoney(r.amountDue, r.currency)
          + " / " + formatMoney(r.amountPaid, r.currency) },
        { label: "Customer", render: (r) => r.customerEmail || "—" },
        { label: "Due Date", render: (r) => formatWhenET(r.dueDate) },
        { label: "Created", render: (r) => formatWhenET(r.created) },
        actionsCol,
      ], "invoices"),
    payouts: simple("Payouts", "Money Stripe sent to the bank, and what is on its way.", links.payouts,
      d.payouts, "No Payouts Yet", "After the first sale, payouts to the bank will show here.",
      [
        { label: "Payout", render: (r) => <span className="sts-id">{r.id}</span> },
        { label: "Status", render: (r) => <Chip value={r.status} /> },
        { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
        { label: "Arrival", render: (r) => formatWhenET(r.arrivalDate) },
        { label: "Created", render: (r) => formatWhenET(r.created) },
        actionsCol,
      ], "payouts"),
    disputes: (
      <>
        <SectionHead title="Disputes & Refunds" link={links.disputes}
          lede="Chargebacks that need a response, and money sent back to customers." />
        <h3>Disputes</h3>
        {!(d.disputes || []).length
          ? <Empty title="No Disputes">Good news — no chargebacks to answer.</Empty>
          : <Table rows={d.disputes} rowKey={(r) => r.id} alertRow={() => true} columns={[
            { label: "Dispute", render: (r) => <span className="sts-id">{r.id}</span> },
            { label: "Status", render: (r) => <Chip value={r.status} /> },
            { label: "Reason", render: (r) => statusLabel(r.reason) },
            { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
            { label: "Evidence Due", render: (r) => formatWhenET(r.evidenceDueBy) },
            actionsCol,
          ]} />}
        <h3>Refunds</h3>
        {!(d.refunds || []).length
          ? <Empty title="No Refunds Yet">Refunds issued in Stripe will show here.</Empty>
          : <Table rows={d.refunds} rowKey={(r) => r.id} columns={[
            { label: "Refund", render: (r) => <span className="sts-id">{r.id}</span> },
            { label: "Status", render: (r) => <Chip value={r.status} /> },
            { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
            { label: "Reason", render: (r) => statusLabel(r.reason) },
            { label: "When", render: (r) => formatWhenET(r.created) },
            actionsCol,
          ]} />}
      </>
    ),
    events: (
      <>
        <SectionHead title="Events & Webhooks" link={links.events}
          lede="What Stripe told us happened, and whether our webhook listener kept up." />
        <div className="sts-cols">
          <div className="sts-card"><h3>Webhook Endpoints</h3>
            {!(d.webhooks && d.webhooks.endpoints || []).length
              ? <p>No webhook endpoints found.</p>
              : d.webhooks.endpoints.map((e) => (
                <p key={e.id}><Chip value={e.status} /> <span className="sts-id">{e.url}</span><br />
                  <span className="sts-meta">{(e.enabledEvents || []).join(", ")}</span></p>))}
            <Ext href={links.webhooks}>Open Webhooks In Stripe</Ext>
          </div>
          <div className="sts-card"><h3>Processed Here</h3>
            <dl className="sts-facts">
              <div><dt>Processed</dt><dd>{d.webhooks ? d.webhooks.d1.processed : "—"}</dd></div>
              <div><dt>Failed</dt><dd>{d.webhooks ? d.webhooks.d1.failed : "—"}</dd></div>
              <div><dt>Last Event</dt><dd>{formatWhenET(d.webhooks && d.webhooks.d1.lastAt)}</dd></div>
            </dl>
          </div>
        </div>
        <h3>Recent Events</h3>
        {!(d.events || []).length
          ? <Empty title="No Events Yet">Stripe events will show here as things happen.</Empty>
          : <Table rows={page(d.events)} rowKey={(r) => r.id} columns={[
            { label: "Event", render: (r) => <span className="sts-id">{r.type}</span> },
            { label: "ID", render: (r) => <span className="sts-id">{r.id}</span> },
            { label: "When", render: (r) => formatWhenET(r.created) },
            actionsCol,
          ]} />}
      </>
    ),
    reconciliation: (
      <>
        <SectionHead title="Reconciliation" link={links.home}
          lede="Do our records and Stripe agree? Mismatches are named plainly, never hidden." />
        <div className="sts-grid">
          <Stat label="Founding Members (Our Records)"
            value={d.reconciliation ? d.reconciliation.foundingMembers : "—"} />
          <Stat label="Entitled Right Now"
            value={d.reconciliation ? d.reconciliation.entitled : "—"} />
          <Stat label="Active Or Trialing In Stripe"
            value={ov ? ov.subscriptions.active + ov.subscriptions.trialing : "—"} />
          <Stat label="Mismatches"
            value={d.reconciliation ? d.reconciliation.mismatches.length : "—"} />
        </div>
        {(d.reconciliation && d.reconciliation.alerts || []).map((a, i) => (
          <div key={i} className={"sts-alert" + (a.severity === "info" ? " sts-alert-info" : "")}>
            {a.message} {a.link && <Ext href={a.link}>Open in Stripe</Ext>}</div>
        ))}
        {!(d.reconciliation && d.reconciliation.mismatches || []).length
          ? <Empty title="Everything Agrees">No mismatches between our records and Stripe.</Empty>
          : d.reconciliation.mismatches.map((m, i) => (
            <div key={i} className="sts-alert">{m.message}{" "}
              {m.link && <Ext href={m.link}>Open in Stripe</Ext>}</div>))}
      </>
    ),
    connection: (
      <>
        <SectionHead title="Connection & Settings" link={links.apiKeys}
          lede="Whether Admin can read Stripe, and the display settings this view follows." />
        {notConnected && (
          <div className="sts-card">
            <h3>Connect Stripe In Four Steps</h3>
            <ol className="sts-steps">
              <li>Open <Ext href={links.apiKeys}>Stripe API Keys</Ext> and confirm live mode.</li>
              <li>Create a restricted key with read-only permissions — never a full-access key.</li>
              <li>Add it to the Worker as the STRIPE_SECRET_KEY secret.</li>
              <li>Come back here and refresh. Numbers appear; nothing here can move money.</li>
            </ol>
          </div>
        )}
        <div className="sts-cols">
          <div className="sts-card"><h3>Connection</h3>
            <dl className="sts-facts">
              <div><dt>Status</dt><dd>{notConnected ? "Not connected" : "Connected"}</dd></div>
              <div><dt>Mode</dt><dd>{d.livemode === null || d.livemode === undefined
                ? "—" : d.livemode ? "Live" : "Test"}</dd></div>
              <div><dt>Account</dt><dd>{d.account ? d.account.name + " (" + d.account.id + ")" : "—"}</dd></div>
              <div><dt>Read Key Present</dt><dd>{d.connection && d.connection.secretPresent ? "Yes" : "No"}</dd></div>
              <div><dt>Webhook Secret Present</dt><dd>{d.connection && d.connection.webhookSecretPresent ? "Yes" : "No"}</dd></div>
              <div><dt>Last Sync</dt><dd>{formatWhenET(d.connection && d.connection.lastSyncAt)}</dd></div>
              <div><dt>Last Error</dt><dd>{(d.connection && d.connection.lastError) || "None"}</dd></div>
            </dl>
          </div>
          <div className="sts-card"><h3>Display Settings</h3>
            <dl className="sts-facts">
              <div><dt>Default Range</dt><dd>{cfg.defaultRangeDays} days</dd></div>
              <div><dt>Page Size</dt><dd>{cfg.pageSize} rows</dd></div>
              <div><dt>Stale After</dt><dd>{cfg.staleAfterMinutes} minutes</dd></div>
              <div><dt>Expiry Warning</dt><dd>{cfg.expiryWarningHours} hours</dd></div>
            </dl>
            <p className="sts-meta">These values come from settings, never hard-coded in the view.</p>
          </div>
        </div>
        <div className="sts-card"><h3>Stripe Dashboard Shortcuts</h3>
          <p className="sts-rowactions">
            {Object.entries(links).map(([k, href]) => (
              <a key={k} className="sts-btn sts-btn-quiet" href={href}
                target="_blank" rel="noreferrer">{statusLabel(k.replace(/([A-Z])/g, "_$1").toLowerCase())}</a>
            ))}
          </p>
        </div>
      </>
    ),
  };

  return (
    <section className="sts">
      <div className="sts-topbar">
        <div className="sts-badges">
          <span className={"sts-badge" + (notConnected ? " sts-badge-warn" : "")}>
            {notConnected ? "Not Connected" : d.livemode ? "Live Mode" : "Test Mode"}</span>
          {d.account && <span className="sts-badge">{d.account.name}</span>}
          <span className="sts-meta">Updated {formatWhenET(d.fetchedAt)}
            {d.stale ? " — showing the last good numbers (stale)" : ""}</span>
        </div>
        {onRefresh && <button type="button" className="sts-btn" onClick={onRefresh}>Refresh</button>}
      </div>
      {notConnected && section !== "connection" && (
        <div className="sts-alert" role="alert">
          Stripe is not connected yet, so there are no numbers to show.{" "}
          <button type="button" className="sts-btn sts-btn-quiet"
            onClick={() => pick("connection")}>See Setup Steps</button>
        </div>
      )}
      {state === "empty" && section === "overview" && (
        <p className="sts-notice">Honest zero state: connected, but no sales yet.</p>
      )}
      <ul className="sts-nav" aria-label="Stripe subsections">
        {SUBSECTIONS.map((s) => (
          <li key={s.id}>
            <button type="button" className={section === s.id ? "is-active" : undefined}
              aria-current={section === s.id ? "page" : undefined}
              onClick={() => pick(s.id)}>
              {s.label}{counts[s.id] ? <> <span className="sts-count">({counts[s.id]})</span></> : null}
            </button>
          </li>
        ))}
      </ul>
      {views[section]}
    </section>
  );
}
