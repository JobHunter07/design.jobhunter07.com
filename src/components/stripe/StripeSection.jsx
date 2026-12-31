import React, { useMemo, useState } from "react";
import {
  SUBSECTIONS, DEFAULT_SETTINGS, DASHBOARD_LINKS, formatMoney,
  formatWhenET, statusLabel, funnel, filterSessions, toCsv,
  API_NO_DELETE, findOp, gateAllows, validateCrudForm, defaultValues,
  paramsFromValues, changePreview, confirmationMatches, applySimulatedCrud,
  visibleFields, paymentActionsFor,
} from "./stripeSection.js";
import "./stripe-section.css";

/* Admin > Stripe (CRUD v2). Plain JSX + CSS, no MUI, so the same
   trio runs in design Storybook (React 19) and Admin (React 18).
   Reads come from the Worker bundle (contract.md). Writes flow
   form -> change-preview -> confirm (typed verb and/or amount for
   destructive/money ops) and then either:
   - onMutate(intent) in Admin -> POST /admin/stripe/mutate, or
   - simulate=true in Storybook/preview -> local sample state only.
   Write gates default OFF; disabled actions name the reason.
   Webhook secret / checkout URL render once from the result and
   are never stored. This component never fetches, never sees a
   secret key, and has no raw card fields anywhere. */

const GOOD = ["paid", "succeeded", "active", "complete", "enabled", "valid", "in_transit"];
const WARN = ["past_due", "failed", "needs_response", "unpaid", "open", "delinquent",
  "canceled", "expired", "incomplete", "uncollectible", "warning", "critical",
  "void", "lost", "disabled", "draft", "pending", "under_review"];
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
const Note = ({ children }) => <p className="sts-note">{children}</p>;
function CopyId({ id, label }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="sts-btn sts-btn-quiet" onClick={() => {
      if (navigator.clipboard) navigator.clipboard.writeText(id).catch(() => {});
      setDone(true);
    }}>{done ? "Copied" : label || "Copy ID"}</button>
  );
}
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
const newKey = () => (typeof crypto !== "undefined" && crypto.randomUUID
  ? crypto.randomUUID()
  : "intent-" + Date.now() + "-" + Math.floor(Math.random() * 1e9));

export default function StripeSection({
  data = null, state = "ready", initialSection = "overview",
  onRefresh, onSectionChange, settings,
  writeGates, onMutate, simulate = false, initialCrud = null,
} = {}) {
  const cfg = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  const [section, setSection] = useState(
    SUBSECTIONS.some((s) => s.id === initialSection) ? initialSection : "overview");
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [localData, setLocalData] = useState(null);
  const [toast, setToast] = useState(null);
  const d = localData || data || {};
  const ov = d.overview || null;
  const sessions = useMemo(
    () => filterSessions(d.sessions || [], { status, paymentStatus, search }),
    [d.sessions, status, paymentStatus, search]);

  /* ---- CRUD state machine: form -> preview -> confirm -> result ---- */
  const buildCrud = (resource, op, row, preset) => {
    const opDef = findOp(resource, op);
    if (!opDef) return null;
    const before = defaultValues(opDef, row, cfg);
    return {
      opDef, row: row || null, before,
      values: { ...before, ...((preset && preset.values) || {}) },
      step: (preset && preset.step) || (opDef.fields.length ? "form" : "preview"),
      typed: (preset && preset.typed) || { verb: "", amount: "" },
      errors: {}, busy: false,
      result: (preset && preset.result) || null,
      error: (preset && preset.error) || null,
      idempotencyKey: newKey(),
    };
  };
  const [crud, setCrud] = useState(() => (initialCrud
    ? buildCrud(initialCrud.resource, initialCrud.op, initialCrud.row, initialCrud)
    : null));
  const openCrud = (resource, op, row, preset) =>
    setCrud(buildCrud(resource, op, row, preset));
  const closeCrud = () => {
    if (crud && crud.step === "success" && crud.result)
      setToast({ message: crud.result.message, dashboardUrl: crud.result.dashboardUrl });
    setCrud(null);
  };
  const crudAmountCents = () => {
    if (!crud) return null;
    const v = crud.values.amount;
    if (v !== undefined && String(v).trim() !== "")
      return Math.round(Number(v) * 100);
    const r = crud.row || {};
    return r.amount != null ? r.amount : r.amountDue != null ? r.amountDue : null;
  };
  const submitCrud = async () => {
    if (!crud) return;
    const params = paramsFromValues(crud.opDef, crud.values);
    const intent = {
      resource: crud.opDef.resource, op: crud.opDef.op,
      id: crud.row ? crud.row.id : undefined, params,
      confirmation: { verb: crud.typed.verb || undefined,
        amountCents: crud.opDef.money ? crudAmountCents() : undefined },
      idempotencyKey: crud.idempotencyKey,
    };
    setCrud({ ...crud, busy: true, error: null });
    try {
      let result;
      if (simulate) {
        const applied = applySimulatedCrud(d, intent);
        setLocalData(applied.data);
        result = applied.result;
      } else if (onMutate) {
        result = await onMutate(intent);
        if (onRefresh) onRefresh();
      } else {
        throw { code: "no_mutation_handler",
          message: "No mutation handler is wired here, so nothing was changed." };
      }
      setCrud((c) => c && { ...c, busy: false, step: "success",
        result: result || { message: crud.opDef.label + " done." } });
    } catch (e) {
      setCrud((c) => c && { ...c, busy: false, step: "error",
        error: { code: (e && e.code) || "mutation_failed",
          message: (e && e.message) || "Stripe did not confirm the change. Nothing was retried automatically." } });
    }
  };

  /* Gate-aware write button. Disabled buttons name the reason. */
  const ActionBtn = ({ resource, op, row, label, preset, disabledReason, primary }) => {
    const opDef = findOp(resource, op);
    if (!opDef) return null;
    const gate = gateAllows(writeGates, opDef);
    const reason = disabledReason || (!gate.allowed ? gate.reason : null);
    return (
      <button type="button" disabled={!!reason} title={reason || undefined}
        aria-disabled={!!reason || undefined}
        className={"sts-btn sts-btn-quiet"
          + (opDef.destructive ? " sts-btn-danger" : "")
          + (primary ? " sts-btn-sage" : "")}
        onClick={() => openCrud(resource, op, row, preset)}>
        {label || opDef.label}
      </button>
    );
  };
  const GateBanner = ({ gate }) => {
    const probe = { resource: "probe", op: "probe", tier: 1, gate, fields: [] };
    const g = gateAllows(writeGates, probe);
    if (g.allowed) return null;
    return (
      <div className="sts-alert sts-alert-info" role="status">
        <strong>Writes Off.</strong> {g.reason} Reading still works;
        flip the gate in settings when you are ready.
      </div>
    );
  };
  const RowActions = ({ id, dashboardUrl, children }) => (
    <span className="sts-rowactions">
      {children}
      <CopyId id={id} />
      {dashboardUrl && <a className="sts-btn sts-btn-quiet" href={dashboardUrl}
        target="_blank" rel="noreferrer">Open in Stripe</a>}
    </span>
  );
  const Toolbar = ({ children }) => <div className="sts-toolbar">{children}</div>;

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
        <p>{(d.error && d.error.message) || "Something went wrong reaching Stripe. Nothing was changed."}</p>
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
        lede={"The last " + cfg.defaultRangeDays + " days at a glance. " + API_NO_DELETE.overview} />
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
        lede="Every checkout someone opened, paid or not. Create a session to get a checkout URL once, or expire an open session." />
      <GateBanner gate="payments" />
      <Toolbar>
        <ActionBtn resource="checkoutSessions" op="create" primary />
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
      </Toolbar>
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
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
              {r.status === "open" && <ActionBtn resource="checkoutSessions" op="expire" row={r} label="Expire" />}
            </RowActions>) },
        ]} />{moreNote(sessions, "sessions")}</>}
    </>
  );

  const simple = (title, lede, link, rows, emptyTitle, emptyBody, columns, key, toolbar, note) => (
    <>
      <SectionHead title={title} lede={lede} link={link} />
      {toolbar}
      {note && <Note>{note}</Note>}
      {!(rows || []).length
        ? <Empty title={emptyTitle}>{emptyBody}</Empty>
        : <><Table rows={page(rows)} rowKey={(r) => r.id} columns={columns} />{moreNote(rows, key)}</>}
    </>
  );

  const paymentsView = simple("Payments",
    "Charges that reached Stripe, succeeded or failed. Capture, confirm, cancel or refund from the row — capture and confirm move money, so they ask for the typed verb and exact amount.",
    links.payments, d.payments, "No Payments Yet",
    "When someone pays, the charge, fee and net will show here.",
    [
      { label: "Payment", render: (r) => <span className="sts-id">{r.id}</span> },
      { label: "Status", render: (r) => <><Chip value={r.status} />{r.refunded && <> <Chip value="refunded" /></>}</> },
      { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
      { label: "Fee / Net", render: (r) => formatMoney(r.fee, r.currency) + " / " + formatMoney(r.net, r.currency) },
      { label: "Customer", render: (r) => r.customerEmail || "—" },
      { label: "Description", render: (r) => r.description || r.failureMessage || "—" },
      { label: "When", render: (r) => formatWhenET(r.created) },
      { label: "Actions", noLabel: true, render: (r) => (
        <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
          {paymentActionsFor(r).map((a) => (
            <ActionBtn key={a.resource + "." + a.op} resource={a.resource}
              op={a.op} row={r} label={a.label}
              preset={a.op === "create" && a.resource === "refunds"
                ? { values: { amount: (r.amount / 100).toFixed(2),
                    reason: "requested_by_customer" } } : undefined} />))}
        </RowActions>) },
    ], "payments",
    <><GateBanner gate="payments" /><Toolbar>
      <ActionBtn resource="paymentIntents" op="create" primary />
    </Toolbar></>,
    API_NO_DELETE.charges);

  const subscriptionsView = simple("Subscriptions",
    "Who is paying monthly, trialing, past due or canceled. Cancel, pause, resume or edit from the row.",
    links.subscriptions, d.subscriptions, "No Subscriptions Yet",
    "Founding Members will appear here once someone subscribes.",
    [
      { label: "Subscription", render: (r) => <span className="sts-id">{r.id}</span> },
      { label: "Status", render: (r) => <><Chip value={r.status} />
        {r.collectionPaused && <> <Chip value="paused" /></>}</> },
      { label: "Customer", render: (r) => r.customerEmail || "—" },
      { label: "Product", render: (r) => <>{productLabel(r)}
        {(r.items || []).length > 1 && <span className="sts-meta"><br />
          {r.items.length} items: {r.items.map((i) =>
            (i.priceId || i.price || "—") + " ×" + (i.quantity ?? 1)).join("; ")}</span>}</> },
      { label: "Price", render: (r) => formatMoney(r.priceAmount, r.currency) + (r.interval ? " / " + r.interval : "") },
      { label: "Trial Ends", render: (r) => formatWhenET(r.trialEnd) },
      { label: "Period Ends", render: (r) => formatWhenET(r.currentPeriodEnd)
        + (r.cancelAtPeriodEnd ? " (cancels then)" : "") },
      { label: "Actions", noLabel: true, render: (r) => (
        <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
          <ActionBtn resource="subscriptions" op="update" row={r} label="Edit" />
          {r.status !== "canceled" && !r.cancelAtPeriodEnd && <>
            <ActionBtn resource="subscriptions" op="cancelAtPeriodEnd" row={r} label="Cancel At Period End" />
            <ActionBtn resource="subscriptions" op="cancelNow" row={r} label="Cancel Now" /></>}
          {r.cancelAtPeriodEnd && <ActionBtn resource="subscriptions" op="resume" row={r} label="Resume" />}
          {r.status !== "canceled" && (r.collectionPaused
            ? <ActionBtn resource="subscriptions" op="resumeCollection" row={r} label="Resume Collection" />
            : <ActionBtn resource="subscriptions" op="pauseCollection" row={r} label="Pause Collection" />)}
        </RowActions>) },
    ], "subscriptions",
    <><GateBanner gate="billing" /><Toolbar>
      <ActionBtn resource="subscriptions" op="create" primary />
    </Toolbar></>);

  const customersView = simple("Customers",
    "People Stripe knows about, and what they have spent. Payment methods are list and detach only — brand and last 4, never raw card data.",
    links.customers, d.customers, "No Customers Yet",
    "Customers are created when someone checks out, or create one here.",
    [
      { label: "Customer", render: (r) => <>{r.name || "—"}<br /><span className="sts-meta">{r.email || "—"}</span>
        {(r.paymentMethods || []).map((m) => (
          <span key={m.id} className="sts-meta"><br />{statusLabel(m.brand)} ending {m.last4}
            {" "}<ActionBtn resource="customers" op="detachPaymentMethod" row={r} label="Detach"
              preset={{ values: { paymentMethodId: m.id } }} /></span>))}</> },
      { label: "Subscriptions", render: (r) => r.subscriptions },
      { label: "Total Spent", render: (r) => formatMoney(r.totalSpent, r.currency) },
      { label: "Standing", render: (r) => r.delinquent
        ? <Chip value="delinquent" /> : <Chip value="active" /> },
      { label: "Since", render: (r) => formatWhenET(r.created) },
      { label: "Actions", noLabel: true, render: (r) => (
        <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
          <ActionBtn resource="customers" op="update" row={r} label="Edit" />
          <ActionBtn resource="customers" op="delete" row={r} label="Delete" />
        </RowActions>) },
    ], "customers",
    <><GateBanner gate="customers" /><Toolbar>
      <ActionBtn resource="customers" op="create" primary />
    </Toolbar></>);

  const priceActions = (p) => (
    <span className="sts-rowactions">
      <ActionBtn resource="prices" op="update" row={p} label="Edit Price" />
      <ActionBtn resource="prices" op="clone" row={p} label="Clone Price" />
      {p.active
        ? <ActionBtn resource="prices" op="archive" row={p} label="Archive Price" />
        : <ActionBtn resource="prices" op="reactivate" row={p} label="Reactivate Price" />}
    </span>
  );
  const productsView = (
    <>
      <SectionHead title="Products, Prices & Payment Links" link={links.products}
        lede="What is for sale, at what price, and how each payment link converts." />
      <GateBanner gate="catalog" />
      <Toolbar>
        <ActionBtn resource="products" op="create" primary />
        <ActionBtn resource="prices" op="create" />
        <ActionBtn resource="paymentLinks" op="create" />
      </Toolbar>
      <h3>Products And Prices</h3>
      <Note>{API_NO_DELETE.prices}</Note>
      {!(d.products || []).length
        ? <Empty title="No Products Yet">Create the first product here, or in Stripe.</Empty>
        : <Table rows={d.products} rowKey={(r) => r.id} columns={[
          { label: "Product", render: (r) => <>{r.name}<br /><span className="sts-id">{r.id}</span></> },
          { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
          { label: "Prices", render: (r) => (r.prices || []).length
            ? (r.prices || []).map((p) => (
              <div key={p.id} className="sts-price-row">
                <span>{formatMoney(p.amount, p.currency)}
                  {p.interval ? " / " + p.interval : " one-time"}
                  {p.nickname ? " · " + p.nickname : ""} {p.active ? "" : "(archived)"}</span>
                {priceActions(p)}
              </div>))
            : "—" },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
              <ActionBtn resource="products" op="update" row={r} label="Edit" />
              {r.active
                ? <ActionBtn resource="products" op="archive" row={r} label="Archive" />
                : <ActionBtn resource="products" op="reactivate" row={r} label="Reactivate" />}
              <ActionBtn resource="products" op="delete" row={r} label="Delete"
                disabledReason={(r.prices || []).length
                  ? "Stripe only deletes a product with no prices. Archive it instead." : null} />
            </RowActions>) },
        ]} />}
      <h3>Payment Links</h3>
      <Note>{API_NO_DELETE.paymentLinks}</Note>
      {!(d.paymentLinks || []).length
        ? <Empty title="No Payment Links Yet">Create a payment link for a price to get a buy page.</Empty>
        : <Table rows={d.paymentLinks} rowKey={(r) => r.id} columns={[
          { label: "Link", render: (r) => <>{r.productName || "—"}<br />
            <span className="sts-id">{r.id}</span></> },
          { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
          { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
          { label: "Funnel", render: (r) => r.sessionsOpened + " opened · "
            + r.sessionsComplete + " complete · " + r.sessionsPaid + " paid" },
          { label: "Conversion", render: (r) => (r.conversionPct ?? "—") + "%" },
          { label: "Revenue", render: (r) => formatMoney(r.revenue, r.currency) },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
              {r.url && <Ext href={r.url}>Buy Page</Ext>}
              <ActionBtn resource="paymentLinks" op="update" row={r} label="Edit" />
              {r.active
                ? <ActionBtn resource="paymentLinks" op="deactivate" row={r} label="Deactivate" />
                : <ActionBtn resource="paymentLinks" op="reactivate" row={r} label="Reactivate" />}
            </RowActions>) },
        ]} />}
    </>
  );

  const couponsView = (
    <>
      <SectionHead title="Coupons & Promotion Codes" link={links.coupons}
        lede="Discounts that exist in Stripe and how often they have been used." />
      <GateBanner gate="catalog" />
      <Toolbar>
        <ActionBtn resource="coupons" op="create" primary />
        <ActionBtn resource="promotionCodes" op="create" />
      </Toolbar>
      <h3>Coupons</h3>
      {!(d.coupons || []).length
        ? <Empty title="No Coupons Yet">Create a coupon here, then a promotion code customers can type.</Empty>
        : <Table rows={d.coupons} rowKey={(r) => r.id} columns={[
          { label: "Coupon", render: (r) => <>{r.name || r.id}<br /><span className="sts-id">{r.id}</span></> },
          { label: "Discount", render: (r) => r.percentOff != null ? r.percentOff + "% off"
            : formatMoney(r.amountOff, r.currency) + " off" },
          { label: "Redeemed", render: (r) => r.timesRedeemed
            + (r.maxRedemptions ? " of " + r.maxRedemptions : "") },
          { label: "Redeem By", render: (r) => formatWhenET(r.redeemBy) },
          { label: "Valid", render: (r) => r.valid ? <Chip value="valid" /> : <Chip value="expired" /> },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id}>
              <ActionBtn resource="coupons" op="update" row={r} label="Edit" />
              <ActionBtn resource="coupons" op="delete" row={r} label="Delete" />
            </RowActions>) },
        ]} />}
      <h3>Promotion Codes</h3>
      <Note>{API_NO_DELETE.promotionCodes}</Note>
      {!(d.promotionCodes || []).length
        ? <Empty title="No Promotion Codes Yet">Codes customers can type at checkout will show here.</Empty>
        : <Table rows={d.promotionCodes} rowKey={(r) => r.id} columns={[
          { label: "Code", render: (r) => <span className="sts-id">{r.code}</span> },
          { label: "Coupon", render: (r) => r.couponName || "—" },
          { label: "Redeemed", render: (r) => r.timesRedeemed
            + (r.maxRedemptions ? " of " + r.maxRedemptions : "") },
          { label: "Expires", render: (r) => formatWhenET(r.expiresAt) },
          { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id}>
              <ActionBtn resource="promotionCodes" op="update" row={r} label="Edit" />
              {r.active && <ActionBtn resource="promotionCodes" op="deactivate" row={r} label="Deactivate" />}
            </RowActions>) },
        ]} />}
    </>
  );

  const invoiceActions = (r) => (<>
    {r.status === "draft" && <>
      <ActionBtn resource="invoices" op="updateDraft" row={r} label="Edit Draft" />
      <ActionBtn resource="invoices" op="addItem" row={r} label="Add Item" />
      <ActionBtn resource="invoices" op="removeItem" row={r} label="Remove Item" />
      <ActionBtn resource="invoices" op="finalize" row={r} label="Finalize" />
      <ActionBtn resource="invoices" op="deleteDraft" row={r} label="Delete Draft" /></>}
    {r.status === "open" && <>
      <ActionBtn resource="invoices" op="pay" row={r} label="Pay" />
      <ActionBtn resource="invoices" op="send" row={r} label="Send" />
      <ActionBtn resource="invoices" op="void" row={r} label="Void" />
      <ActionBtn resource="invoices" op="markUncollectible" row={r} label="Mark Uncollectible" /></>}
  </>);
  const invoicesView = simple("Invoices",
    "Bills Stripe sent for subscriptions, paid or still open. Drafts can be edited; finalized invoices can be paid, sent, voided or written off.",
    links.invoices, d.invoices, "No Invoices Yet",
    "Invoices appear once subscriptions start billing, or create a draft here.",
    [
      { label: "Invoice", render: (r) => <span className="sts-id">{r.id}</span> },
      { label: "Status", render: (r) => <Chip value={r.status} /> },
      { label: "Due / Paid", render: (r) => formatMoney(r.amountDue, r.currency)
        + " / " + formatMoney(r.amountPaid, r.currency) },
      { label: "Customer", render: (r) => r.customerEmail || "—" },
      { label: "Due Date", render: (r) => formatWhenET(r.dueDate) },
      { label: "Created", render: (r) => formatWhenET(r.created) },
      { label: "Actions", noLabel: true, render: (r) => (
        <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>{invoiceActions(r)}</RowActions>) },
    ], "invoices",
    <><GateBanner gate="billing" /><Toolbar>
      <ActionBtn resource="invoices" op="createDraft" primary />
    </Toolbar></>);

  const manualPayouts = !!(d.connection && d.connection.manualPayouts);
  const payoutsView = simple("Payouts",
    "Money Stripe sent to the bank, and what is on its way.",
    links.payouts, d.payouts, "No Payouts Yet",
    "After the first sale, payouts to the bank will show here.",
    [
      { label: "Payout", render: (r) => <span className="sts-id">{r.id}</span> },
      { label: "Status", render: (r) => <Chip value={r.status} /> },
      { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
      { label: "Arrival", render: (r) => formatWhenET(r.arrivalDate) },
      { label: "Created", render: (r) => formatWhenET(r.created) },
      { label: "Actions", noLabel: true, render: (r) => (
        <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
          {(r.status === "pending" || r.status === "in_transit") &&
            <ActionBtn resource="payouts" op="cancelPending" row={r} label="Cancel Pending" />}
          <ActionBtn resource="payouts" op="updateMetadata" row={r} label="Edit" />
        </RowActions>) },
    ], "payouts",
    <><GateBanner gate="payouts" /><Toolbar>
      <ActionBtn resource="payouts" op="create" primary
        disabledReason={manualPayouts ? null
          : "This account is on automatic payouts, so Stripe pays the bank on its own schedule. Manual payout creation is disabled."} />
    </Toolbar></>,
    API_NO_DELETE.payouts
      + (manualPayouts ? " This account allows manual payouts (sample)." : ""));

  const rateTable = (rows, resource, emptyTitle, emptyBody, columns) => (
    !(rows || []).length
      ? <Empty title={emptyTitle}>{emptyBody}</Empty>
      : <Table rows={rows} rowKey={(r) => r.id} columns={columns.concat([
        { label: "Actions", noLabel: true, render: (r) => (
          <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
            <ActionBtn resource={resource} op="update" row={r} label="Edit" />
            {r.active && <ActionBtn resource={resource} op="archive" row={r} label="Archive" />}
          </RowActions>) },
      ])} />
  );
  const taxView = (
    <>
      <SectionHead title="Tax & Shipping Rates" link={links.products}
        lede="Rates checkout can add on top of a price. Amounts and percentages are fixed at creation — archive and recreate to change them." />
      <GateBanner gate="catalog" />
      <Toolbar>
        <ActionBtn resource="taxRates" op="create" primary />
        <ActionBtn resource="shippingRates" op="create" />
      </Toolbar>
      <h3>Tax Rates</h3>
      {rateTable(d.taxRates, "taxRates", "No Tax Rates Yet",
        "Create a tax rate if checkout should add tax. No sales tax is collected today.",
        [
          { label: "Rate", render: (r) => <>{r.displayName}<br /><span className="sts-id">{r.id}</span></> },
          { label: "Percentage", render: (r) => r.percentage + "%" + (r.inclusive ? " inclusive" : "") },
          { label: "Jurisdiction", render: (r) => r.jurisdiction || "—" },
          { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
        ])}
      <h3>Shipping Rates</h3>
      {rateTable(d.shippingRates, "shippingRates", "No Shipping Rates Yet",
        "Create a shipping rate if checkout should charge for delivery.",
        [
          { label: "Rate", render: (r) => <>{r.displayName}<br /><span className="sts-id">{r.id}</span></> },
          { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
          { label: "Delivery", render: (r) => r.deliveryEstimate || "—" },
          { label: "Active", render: (r) => r.active ? <Chip value="active" /> : <Chip value="inactive" /> },
        ])}
    </>
  );

  const disputesView = (
    <>
      <SectionHead title="Disputes & Refunds" link={links.disputes}
        lede="Chargebacks that need a response, and money sent back to customers." />
      <GateBanner gate="disputes" />
      <h3>Disputes</h3>
      <Note>{API_NO_DELETE.disputes}</Note>
      {!(d.disputes || []).length
        ? <Empty title="No Disputes">Good news — no chargebacks to answer.</Empty>
        : <Table rows={d.disputes} rowKey={(r) => r.id} alertRow={() => true} columns={[
          { label: "Dispute", render: (r) => <span className="sts-id">{r.id}</span> },
          { label: "Status", render: (r) => <Chip value={r.status} /> },
          { label: "Reason", render: (r) => statusLabel(r.reason) },
          { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
          { label: "Evidence Due", render: (r) => formatWhenET(r.evidenceDueBy) },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
              {r.status === "needs_response" && <>
                <ActionBtn resource="disputes" op="saveEvidence" row={r} label="Save Evidence" />
                <ActionBtn resource="disputes" op="submitEvidence" row={r} label="Submit Evidence" />
                <ActionBtn resource="disputes" op="close" row={r} label="Accept Dispute" /></>}
              <ActionBtn resource="disputes" op="updateMetadata" row={r} label="Edit" />
            </RowActions>) },
        ]} />}
      <h3>Refunds</h3>
      <Note>Refunds start from a payment row under Payments, so the amount
        and customer are always in front of you.</Note>
      {!(d.refunds || []).length
        ? <Empty title="No Refunds Yet">Refunds issued in Stripe will show here.</Empty>
        : <Table rows={d.refunds} rowKey={(r) => r.id} columns={[
          { label: "Refund", render: (r) => <span className="sts-id">{r.id}</span> },
          { label: "Status", render: (r) => <Chip value={r.status} /> },
          { label: "Amount", render: (r) => formatMoney(r.amount, r.currency) },
          { label: "Reason", render: (r) => statusLabel(r.reason) },
          { label: "When", render: (r) => formatWhenET(r.created) },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl}>
              {r.status === "pending" &&
                <ActionBtn resource="refunds" op="cancelPending" row={r} label="Cancel Pending" />}
              <ActionBtn resource="refunds" op="updateMetadata" row={r} label="Edit" />
            </RowActions>) },
        ]} />}
    </>
  );

  const eventsView = (
    <>
      <SectionHead title="Events & Webhooks" link={links.events}
        lede="What Stripe told us happened, and whether our webhook listener kept up." />
      <GateBanner gate="webhooks" />
      <Toolbar>
        <ActionBtn resource="webhookEndpoints" op="create" primary />
      </Toolbar>
      <div className="sts-cols">
        <div className="sts-card"><h3>Webhook Endpoints</h3>
          {!(d.webhooks && d.webhooks.endpoints || []).length
            ? <p>No webhook endpoints found.</p>
            : d.webhooks.endpoints.map((e) => (
              <div key={e.id} className="sts-price-row">
                <span><Chip value={e.status} /> <span className="sts-id">{e.url}</span><br />
                  <span className="sts-meta">{(e.enabledEvents || []).join(", ")}</span></span>
                <span className="sts-rowactions">
                  <ActionBtn resource="webhookEndpoints" op="update" row={e} label="Edit" />
                  {e.status === "enabled"
                    ? <ActionBtn resource="webhookEndpoints" op="disable" row={e} label="Disable" />
                    : <ActionBtn resource="webhookEndpoints" op="enable" row={e} label="Enable" />}
                  <ActionBtn resource="webhookEndpoints" op="delete" row={e} label="Delete" />
                </span>
              </div>))}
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
      <Note>{API_NO_DELETE.events}</Note>
      {!(d.events || []).length
        ? <Empty title="No Events Yet">Stripe events will show here as things happen.</Empty>
        : <Table rows={page(d.events)} rowKey={(r) => r.id} columns={[
          { label: "Event", render: (r) => <span className="sts-id">{r.type}</span> },
          { label: "ID", render: (r) => <span className="sts-id">{r.id}</span> },
          { label: "When", render: (r) => formatWhenET(r.created) },
          { label: "Actions", noLabel: true, render: (r) => (
            <RowActions id={r.id} dashboardUrl={r.dashboardUrl} />) },
        ]} />}
    </>
  );

  const reconciliationView = (
    <>
      <SectionHead title="Reconciliation" link={links.home}
        lede="Do our records and Stripe agree? Mismatches are named plainly, never hidden." />
      <Toolbar>
        {onRefresh && <button type="button" className="sts-btn sts-btn-sage"
          onClick={onRefresh}>Refresh / Re-Sync</button>}
      </Toolbar>
      <Note>{API_NO_DELETE.reconciliation}</Note>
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
  );

  const gateRows = [
    ["enabled", "All Writes"], ["catalog", "Catalog"], ["customers", "Customers"],
    ["billing", "Billing"], ["payments", "Payments"], ["refunds", "Refunds"],
    ["disputes", "Disputes"], ["payouts", "Payouts"], ["webhooks", "Webhooks"],
    ["destructive", "Destructive"],
  ];
  const gates = writeGates || {};
  const portal = (d.connection && d.connection.billingPortal) || {};
  const connectionView = (
    <>
      <SectionHead title="Connection & Settings" link={links.apiKeys}
        lede="Whether Admin can read Stripe, which write gates are on, and the display settings this view follows." />
      {notConnected && (
        <div className="sts-card">
          <h3>Connect Stripe In Four Steps</h3>
          <ol className="sts-steps">
            <li>Open <Ext href={links.apiKeys}>Stripe API Keys</Ext> and confirm live mode.</li>
            <li>Add the key to the Worker as the STRIPE_SECRET_KEY secret. It is never shown here.</li>
            <li>Come back here and refresh. Numbers appear; writes stay off until gates flip.</li>
            <li>Turn on write gates in settings, one group at a time, when you are ready.</li>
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
            <div><dt>Secret Present</dt><dd>{d.connection && d.connection.secretPresent ? "Yes" : "No"}</dd></div>
            <div><dt>Webhook Secret Present</dt><dd>{d.connection && d.connection.webhookSecretPresent ? "Yes" : "No"}</dd></div>
            <div><dt>Manual Payouts</dt><dd>{manualPayouts ? "Allowed" : "Automatic schedule"}</dd></div>
            <div><dt>Last Sync</dt><dd>{formatWhenET(d.connection && d.connection.lastSyncAt)}</dd></div>
            <div><dt>Last Error</dt><dd>{(d.connection && d.connection.lastError) || "None"}</dd></div>
          </dl>
        </div>
        <div className="sts-card"><h3>Write Gates</h3>
          <dl className="sts-facts">
            {gateRows.map(([k, label]) => (
              <div key={k}><dt>{label}</dt>
                <dd>{gates[k] ? <Chip value="enabled" /> : <Chip value="disabled" />}</dd></div>
            ))}
            <div><dt>Refund Cap</dt><dd>{gates.maxRefundCents != null
              ? formatMoney(gates.maxRefundCents, "usd") : "No cap set"}</dd></div>
            <div><dt>Payout Cap</dt><dd>{gates.maxPayoutCents != null
              ? formatMoney(gates.maxPayoutCents, "usd") : "No cap set"}</dd></div>
          </dl>
          <p className="sts-meta">Gates live in settings (stripe.admin.writes) and default
            off. Every write is audited with actor, action, risk tier and outcome.</p>
        </div>
        <div className="sts-card"><h3>Billing Portal</h3>
          <p>{portal.headline || "No billing portal headline set."}</p>
          <p className="sts-meta">
            {portal.privacyPolicyUrl && <><Ext href={portal.privacyPolicyUrl}>Privacy Policy</Ext>{" · "}</>}
            {portal.termsUrl && <Ext href={portal.termsUrl}>Terms</Ext>}
          </p>
          <ActionBtn resource="billingPortal" op="update" row={portal} label="Edit Billing Portal" />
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
  );

  const views = {
    overview, sessions: sessionsView, payments: paymentsView,
    subscriptions: subscriptionsView, customers: customersView,
    products: productsView, coupons: couponsView, invoices: invoicesView,
    payouts: payoutsView, tax: taxView, disputes: disputesView,
    events: eventsView, reconciliation: reconciliationView,
    connection: connectionView,
  };

  /* ---- CRUD modal: form -> preview -> confirm -> success/error ---- */
  const renderField = (fld) => {
    const value = crud.values[fld.name];
    const set = (v) => setCrud({ ...crud,
      values: { ...crud.values, [fld.name]: v },
      errors: { ...crud.errors, [fld.name]: undefined } });
    const err = crud.errors[fld.name];
    if (fld.type === "items") {
      const items = Array.isArray(value) ? value : [];
      const liveCount = items.filter((i) => !i.deleted).length;
      const patch = (idx, next) =>
        set(items.map((i, j) => (j === idx ? { ...i, ...next } : i)));
      return (
        <div key={fld.name} className="sts-field sts-field-wide">
          <span>{fld.label}</span>
          {items.map((item, idx) => item.deleted ? (
            <p key={idx} className="sts-meta">
              Removing {item.priceId || item.id} on save.{" "}
              <button type="button" className="sts-btn sts-btn-quiet"
                onClick={() => patch(idx, { deleted: false })}>Undo Remove</button>
            </p>
          ) : (
            <div key={idx} className="sts-item-row">
              <label className="sts-field">Item {idx + 1} Price ID
                <input type="text" value={item.priceId || ""}
                  onChange={(e) => patch(idx, { priceId: e.target.value })} />
              </label>
              <label className="sts-field">Quantity
                <input type="number" min="1" step="1" value={item.quantity ?? 1}
                  onChange={(e) => patch(idx, { quantity: e.target.value })} />
              </label>
              <button type="button" className="sts-btn sts-btn-quiet sts-btn-danger"
                disabled={liveCount <= 1}
                title={liveCount <= 1
                  ? "A subscription needs at least one item." : undefined}
                onClick={() => item.id
                  ? patch(idx, { deleted: true })
                  : set(items.filter((_, j) => j !== idx))}>
                Remove Item
              </button>
            </div>
          ))}
          <button type="button" className="sts-btn"
            onClick={() => set([...items, { priceId: "", quantity: 1 }])}>
            Add Item
          </button>
          {fld.help && <span className="sts-meta">{fld.help}</span>}
          {err && <span className="sts-field-error" role="alert">{err}</span>}
        </div>
      );
    }
    return (
      <label key={fld.name} className="sts-field">
        {fld.label}{fld.required ? " *" : ""}
        {fld.type === "textarea" ? (
          <textarea rows={3} value={value || ""} onChange={(e) => set(e.target.value)} />
        ) : fld.type === "select" ? (
          <select value={value || ""} onChange={(e) => set(e.target.value)}>
            {(fld.options || []).map((o) => (
              <option key={o} value={o}>{statusLabel(o)}</option>))}
          </select>
        ) : fld.type === "checkbox" ? (
          <input type="checkbox" checked={!!value}
            onChange={(e) => set(e.target.checked)} />
        ) : (
          <input type={fld.type === "email" ? "email"
              : fld.type === "url" ? "url"
              : fld.type === "money" || fld.type === "number" || fld.type === "percent"
                ? "number" : "text"}
            step={fld.type === "money" ? "0.01" : undefined}
            min={fld.type === "money" || fld.type === "number" ? "0" : undefined}
            value={value == null ? "" : value}
            onChange={(e) => set(e.target.value)} />
        )}
        {fld.help && <span className="sts-meta">{fld.help}</span>}
        {err && <span className="sts-field-error" role="alert">{err}</span>}
      </label>
    );
  };

  const crudModal = crud && (() => {
    const { opDef } = crud;
    const previewRows = changePreview(opDef, crud.before, crud.values);
    const amountCents = crudAmountCents();
    const typedOk = confirmationMatches(opDef, crud.typed, amountCents);
    const gate = gateAllows(writeGates, opDef, paramsFromValues(opDef, crud.values));
    const rowLabel = crud.row
      ? (crud.row.name || crud.row.email || crud.row.customerEmail
        || crud.row.productName || crud.row.code || crud.row.url || crud.row.id)
      : null;
    const stepTitle = { form: opDef.label, preview: "Preview Changes",
      confirm: "Confirm " + opDef.label, success: "Done", error: "That Did Not Go Through" }[crud.step];
    return (
      <div className="sts-modal-backdrop" onClick={closeCrud}>
        <div className="sts-modal" role="dialog" aria-modal="true"
          aria-label={opDef.label} onClick={(e) => e.stopPropagation()}>
          <div className="sts-modal-head">
            <h3>{stepTitle}</h3>
            <span className="sts-chip">Risk R{opDef.tier}</span>
            <button type="button" className="sts-btn sts-btn-quiet"
              onClick={closeCrud}>Close</button>
          </div>
          {rowLabel && crud.step !== "success" && (
            <p className="sts-meta">Target: {rowLabel}
              {crud.row.id ? <> · <span className="sts-id">{crud.row.id}</span></> : null}</p>)}
          {simulate && crud.step !== "success" && (
            <p className="sts-notice">Simulated with sample data. Nothing touches live Stripe.</p>)}
          {opDef.note && crud.step !== "success" && crud.step !== "error" && (
            <p>{opDef.note}</p>)}

          {crud.step === "form" && (<>
            <div className="sts-form-grid">
              {visibleFields(opDef, crud.values).map(renderField)}</div>
            <div className="sts-modal-actions">
              <button type="button" className="sts-btn" onClick={closeCrud}>Cancel</button>
              <button type="button" className="sts-btn sts-btn-primary" onClick={() => {
                const errors = validateCrudForm(opDef, crud.values);
                if (Object.keys(errors).length) setCrud({ ...crud, errors });
                else setCrud({ ...crud, errors: {}, step: "preview" });
              }}>Preview Changes</button>
            </div>
          </>)}

          {crud.step === "preview" && (<>
            {previewRows.length ? (
              <table className="sts-table sts-preview-table">
                <thead><tr><th>Field</th><th>Before</th><th>After</th></tr></thead>
                <tbody>{previewRows.map((r) => (
                  <tr key={r.field} className={r.changed ? "is-changed" : undefined}>
                    <td data-label="Field">{r.label}</td>
                    <td data-label="Before">{r.before}</td>
                    <td data-label="After">{r.after}</td>
                  </tr>))}</tbody>
              </table>
            ) : <p>No fields to change. Confirm to run {opDef.label.toLowerCase()}.</p>}
            {amountCents != null && opDef.money && (
              <p><strong>Amount: {formatMoney(amountCents, "usd")}</strong></p>)}
            <p className="sts-meta">One intent, one idempotency key
              (<span className="sts-id">{crud.idempotencyKey.slice(0, 8)}…</span>).
              Retrying reuses it, so a double click cannot double-charge.</p>
            <div className="sts-modal-actions">
              {opDef.fields.length > 0 && (
                <button type="button" className="sts-btn"
                  onClick={() => setCrud({ ...crud, step: "form" })}>Back To Form</button>)}
              <button type="button" className="sts-btn" onClick={closeCrud}>Cancel</button>
              <button type="button" className="sts-btn sts-btn-primary"
                onClick={() => setCrud({ ...crud, step: "confirm" })}>Continue</button>
            </div>
          </>)}

          {crud.step === "confirm" && (<>
            <p>You are about to <strong>{opDef.label.toLowerCase()}</strong>
              {rowLabel ? <> for <strong>{rowLabel}</strong></> : null}
              {amountCents != null && opDef.money
                ? <> — <strong>{formatMoney(amountCents, "usd")}</strong></> : null}.
              {simulate ? " This is simulated sample data." : " This changes live Stripe data and is audited."}</p>
            {!gate.allowed && (
              <div className="sts-alert" role="alert">{gate.reason}</div>)}
            {opDef.verb && (
              <label className="sts-field">Type {opDef.verb} To Confirm
                <input type="text" value={crud.typed.verb} autoComplete="off"
                  placeholder={opDef.verb}
                  onChange={(e) => setCrud({ ...crud,
                    typed: { ...crud.typed, verb: e.target.value } })} />
              </label>)}
            {opDef.money && (
              <label className="sts-field">Type The Exact Amount (USD)
                <input type="number" step="0.01" min="0" value={crud.typed.amount}
                  placeholder={amountCents != null ? (amountCents / 100).toFixed(2) : ""}
                  onChange={(e) => setCrud({ ...crud,
                    typed: { ...crud.typed, amount: e.target.value } })} />
              </label>)}
            <div className="sts-modal-actions">
              <button type="button" className="sts-btn"
                onClick={() => setCrud({ ...crud, step: "preview" })}>Back To Preview</button>
              <button type="button" className="sts-btn" onClick={closeCrud}>Cancel</button>
              <button type="button" disabled={!typedOk || !gate.allowed || crud.busy}
                className={"sts-btn " + (opDef.destructive ? "sts-btn-danger-solid" : "sts-btn-primary")}
                onClick={submitCrud}>
                {crud.busy ? "Working…" : opDef.label}
              </button>
            </div>
          </>)}

          {crud.step === "success" && crud.result && (<>
            <div className="sts-alert sts-alert-info" role="status">
              {crud.result.message}</div>
            {crud.result.once && (
              <div className="sts-card sts-once">
                <h3>{crud.result.once.label}</h3>
                <p className="sts-id sts-once-value">{crud.result.once.value}</p>
                <p className="sts-meta">Copy it now. It is never stored,
                  never audited, and will not be shown again.</p>
                <CopyId id={crud.result.once.value} label="Copy" />
              </div>)}
            <div className="sts-modal-actions">
              {crud.result.dashboardUrl && (
                <a className="sts-btn" href={crud.result.dashboardUrl}
                  target="_blank" rel="noreferrer">Open in Stripe</a>)}
              <button type="button" className="sts-btn sts-btn-primary"
                onClick={closeCrud}>Done</button>
            </div>
          </>)}

          {crud.step === "error" && crud.error && (<>
            <div className="sts-error" role="alert">
              <h3>Nothing Was Changed</h3>
              <p>{crud.error.message}</p>
              <p className="sts-meta">Error code: <span className="sts-id">{crud.error.code}</span>
                {crud.error.code === "rate_limited"
                  ? " Stripe asked us to slow down; wait, then retry with the same intent."
                  : ""}</p>
            </div>
            <div className="sts-modal-actions">
              <button type="button" className="sts-btn" onClick={closeCrud}>Close</button>
              <button type="button" className="sts-btn sts-btn-primary"
                onClick={() => setCrud({ ...crud, step: "confirm", error: null })}>
                Try Again (Same Intent)</button>
            </div>
          </>)}
        </div>
      </div>
    );
  })();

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
      {simulate && (
        <p className="sts-notice">Sample data with simulated CRUD. Writes change
          this page only — never live Stripe.</p>)}
      {toast && (
        <div className="sts-toast" role="status">
          <span>{toast.message}</span>
          {toast.dashboardUrl && <Ext href={toast.dashboardUrl}>Open in Stripe</Ext>}
          <button type="button" className="sts-btn sts-btn-quiet"
            onClick={() => setToast(null)}>Dismiss</button>
        </div>)}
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
      {crudModal}
    </section>
  );
}
