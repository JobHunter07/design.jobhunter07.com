import React, { useState } from "react";
import "./content-factory.css";
import {
  BOARD_COUNTS, BOARD_ITEMS, CONSOLE_LINES, FACTORY_LANES, FACTORY_WORKERS,
  PARKED_THREE, type FactoryItem, type FactoryStage,
} from "./data";

const CAT_COLORS: Record<string, string> = {
  "Hiring, Fixed": "#2f6b4f", "For Seekers": "#d95d1e",
  "For Talent Hunters": "#8a5a12", "Building JobHunter07": "#4a5d8a",
};

/** Circular score gauge, as on live board cards: 95 = near-full green ring. */
export function ScoreRing({ score }: { score: number | null | undefined }) {
  if (score == null) return <span className="cf-score-none">No Score</span>;
  const pct = Math.max(0, Math.min(100, score));
  const r = 13, c = 2 * Math.PI * r;
  const color = pct >= 80 ? "#3dff7c" : pct >= 65 ? "#ffb340" : "#ff7a1a";
  return (
    <span className="cf-ring" role="img" aria-label={`Score ${pct} of 100`} title={`Score ${pct}/100`}>
      <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
        <circle cx="16" cy="16" r={r} className="track" />
        <circle cx="16" cy="16" r={r} style={{ stroke: color, strokeDasharray: c, strokeDashoffset: c * (1 - pct / 100) }} />
      </svg>
      <strong>{pct}</strong>
    </span>
  );
}

export function HoldChip({ item }: { item: FactoryItem }) {
  if (!item.holdKind) return null;
  return (
    <span className={`cf-hold-chip cf-hold-${item.holdKind}`}>
      {item.holdKind === "held" ? "⛔ Held By Brian — waiting on your release" : `⚑ Parked — defects · loop ${item.loops ?? 3} of 3`}
    </span>
  );
}

/** One stage card, exactly the live board card anatomy. */
export function StageCard({ item, selectable, selected, onToggle }: {
  item: FactoryItem; selectable?: boolean; selected?: boolean; onToggle?: () => void;
}) {
  return (
    <article className={`cf-card${item.stage === "gate-passed" ? " is-gate-passed" : ""}${selected ? " is-selected" : ""}`}>
      <div className="cf-card-top">
        <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
          {selectable ? (
            <input type="checkbox" className="cf-check" checked={!!selected} onChange={onToggle}
              aria-label={`Select ${item.title} for bulk actions`} />
          ) : null}
          <span className="cf-cat" style={{ background: CAT_COLORS[item.category] ?? "#4a5d8a" }}>{item.category}</span>
        </span>
        <ScoreRing score={item.score} />
      </div>
      <div className="cf-card-title">{item.title}</div>
      {item.keyword ? <div className="cf-card-key">“{item.keyword}”</div> : null}
      <HoldChip item={item} />
      <div className="cf-card-foot">
        {item.crew ? <span className={`cf-crew cf-crew-${item.crew.toLowerCase()}`}>{item.crew}</span> : null}
        {item.working ? <span className="cf-working">● working</span> : null}
        <span>{item.updated}</span>
      </div>
    </article>
  );
}

export function FactoryHud() {
  return (
    <div className="cf-hud" aria-label="Factory totals">
      <div className="cf-stat"><span>Total Posts</span><b>29</b><em>Example board · Dec 19 counts</em></div>
      <div className="cf-stat"><span>Published</span><b>21</b><em>Live on blog.jobhunter07.com</em></div>
      <div className="cf-stat"><span>In Flight</span><b>5</b><em>4 idea · 1 drafted</em></div>
      <div className="cf-stat"><span>Parked / Held</span><b>3</b><em>2 parked · 1 Held By Brian</em></div>
    </div>
  );
}

/** The nine-worker line. Tap a worker for its live console (story: Worker Console). */
export function WorkerLine() {
  return (
    <div className="cf-workers" aria-label="The Worker Line">
      {FACTORY_WORKERS.map((w, i) => (
        <button key={w.id} type="button" className={`cf-worker${w.active ? " is-active" : ""}`}
          aria-label={`Open ${w.name} live console`}>
          <span>{i + 1}</span><b>{w.name}</b><span>{w.sub}</span>
          <span className="cf-worker-count">{w.count}</span>
          <span>{w.active ? "● working" : "idle"}</span>
        </button>
      ))}
    </div>
  );
}

/** Live Board: eight station-bay lanes, cards flow toward Published. */
export function LiveBoard({ items = BOARD_ITEMS, counts = BOARD_COUNTS, selectable = false }: {
  items?: FactoryItem[]; counts?: Record<FactoryStage, number>; selectable?: boolean;
}) {
  const [selected, setSelected] = useState<string[]>(selectable ? PARKED_THREE.map((p) => p.slug) : []);
  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));
  return (
    <div className="cf">
      <div className="cf-head">
        <h2>Live Board</h2>
        <span className="cf-sub">Station bays, left to right — cards flow toward Published. Tap any card to review it.</span>
        <span className="cf-live"><i />LIVE</span>
      </div>
      <FactoryHud />
      <WorkerLine />
      <div className="cf-lanes">
        {FACTORY_LANES.map((lane, idx) => {
          const laneItems = items.filter((i) => i.stage === lane.stage);
          return (
            <section key={lane.stage} className="cf-lane" aria-label={`${lane.label} lane`}>
              <div className="cf-lane-toplight" style={{ background: lane.light }} />
              <div className="cf-lane-head">
                <span className="cf-lane-num">{idx + 1}</span>
                <span className="cf-lane-name">{lane.label}<em>{lane.sub}</em></span>
                <span className="cf-lane-count">{counts[lane.stage]}</span>
              </div>
              {laneItems.length === 0
                ? <div className="cf-lane-empty">Awaiting work</div>
                : laneItems.map((item) => (
                  <StageCard key={item.slug} item={item}
                    selectable={selectable && lane.stage === "parked"}
                    selected={selected.includes(item.slug)}
                    onToggle={() => toggle(item.slug)} />
                ))}
            </section>
          );
        })}
      </div>
      {selectable ? <BulkBar count={selected.length} /> : null}
    </div>
  );
}

export type GeminiCrewState = {
  callsToday?: number; dailyCallCap?: number; tokensToday?: number;
  lastCall?: { label: string; ok: boolean; detail?: string } | null;
};

/** Gemini Crew panel (QA #20): worker-direct free-tier text overflow. */
export function GeminiCrewPanel({ callsToday = 0, dailyCallCap = 40, tokensToday = 0, lastCall = null }: GeminiCrewState) {
  const pct = Math.min(100, Math.round((callsToday / dailyCallCap) * 100));
  const capReached = callsToday >= dailyCallCap;
  return (
    <section className="cf-panel" aria-label="Gemini Crew">
      <span className="cf-crew cf-crew-gemini">Gemini</span><h3>Gemini Crew</h3>
      <span className="cf-tag">Worker-direct · text overflow</span>
      <ul className="cf-rows">
        <li><span>Editor / Research Model</span><span className="cf-chip">gemini-3.5-flash-lite</span></li>
        <li><span>Roles</span><span className="cf-chip">Editor + Research + Overflow</span></li>
        <li><span>Scheduled Runs</span><span className="cf-chip">armed</span></li>
        <li><span>Calls Today</span><span className="cf-chip">{callsToday} / {dailyCallCap} calls</span></li>
        <li><span>Tokens Today</span><span className="cf-chip">{tokensToday.toLocaleString()}</span></li>
        <li><span>Quota Reset</span><span className="cf-chip">midnight Pacific</span></li>
        <li><span>Pace Contribution</span><span className="cf-chip">3 → 5 posts/day</span></li>
        <li><span>Last Call</span><span className="cf-chip">{lastCall ? `${lastCall.label} · ${lastCall.ok ? "ok" : "failed"}` : "none yet"}</span></li>
      </ul>
      <div className="cf-meter-label">
        <span>{capReached ? "Gemini Call Cap Reached" : "Gemini Calls Today"}</span>
        <b>{callsToday} / {dailyCallCap} · {pct}%</b>
      </div>
      <div className="cf-meter" role="img" aria-label={`${pct}% of daily Gemini call cap used`}>
        <div className={`cf-meter-fill${capReached ? " is-cap" : ""}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="cf-sub">
        {lastCall?.detail ? `${lastCall.detail} ` : ""}
        Free-tier text only, called directly by the factory Worker — editor/research
        text spends no neurons, guard-blocked calls overflow here instead of pausing.
        Self-cap keeps us far under free quota; a 429 stops Gemini for the run, never
        a retry loop, never billed. Images stay Cloudflare.
      </p>
    </section>
  );
}

/** Three-crew panels + neuron fuel gauge, as live in Admin. */
export interface PaceGovernorState {
  publishedToday?: number; buffer?: number; allowance?: number;
  bip?: "reserved" | "live";
}
export function CrewPanels({ neuronPct = 38, gemini, pace }: {
  neuronPct?: number; gemini?: GeminiCrewState; pace?: PaceGovernorState;
}) {
  const paceState = { publishedToday: 1, buffer: 0, allowance: 1, bip: "reserved" as const, ...pace };
  return (
    <div className="cf">
      <div className="cf-three">
        <section className="cf-panel" aria-label="Muse Crew">
          <span className="cf-crew cf-crew-Muse">Muse</span><h3>Muse Crew</h3>
          <span className="cf-tag">Release train owner</span>
          <ul className="cf-rows">
            <li><span>Researcher + Writer</span><span className="cf-chip">every 3 hours</span></li>
            <li><span>Editor + SEO + Approver</span><span className="cf-chip">every 3 hours, +1h offset</span></li>
            <li><span>Publisher</span><span className="cf-chip">governed sweep every 3 hours at :07 ET</span></li>
            <li><span>Post Editor + Follow-Upper</span><span className="cf-chip">daily evening</span></li>
            <li><span>Lessons Learned</span><span className="cf-chip">Mondays, with analytics</span></li>
            <li><span>Pace Target</span><span className="cf-chip">10 live/day (ET)</span></li>
            <li><span>Published Today (ET)</span><span className="cf-chip">{paceState.publishedToday} / 10 · Building In Public {paceState.bip === "live" ? "live" : "slot reserved"}</span></li>
            <li><span>Buffer (Gate-Passed Waiting)</span><span className="cf-chip">{paceState.buffer} waiting · next sweep allowance {paceState.allowance}</span></li>
          </ul>
          <p className="cf-sub">Pace governor (Brian, Dec 20): max 10 live posts per ET day, Building In Public counts inside the 10 with its slot reserved, releases spaced per 3-hourly sweep (cap 3), gate-passed excess buffers oldest-first with series order preserved.</p>
        </section>
        <section className="cf-panel" aria-label="Cloudflare Crew">
          <span className="cf-crew cf-crew-cloudflare">Cloudflare</span><h3>Cloudflare Crew</h3>
          <span className="cf-tag">Workers AI · backup publisher</span>
          <ul className="cf-rows">
            <li><span>Writer / Editor Model</span><span className="cf-chip">llama-3.3-70b-instruct-fp8-fast</span></li>
            <li><span>Researcher Model</span><span className="cf-chip">llama-3.1-8b-instruct-fp8-fast</span></li>
            <li><span>Scheduled Runs</span><span className="cf-chip">armed</span></li>
            <li><span>Runs Today</span><span className="cf-chip">6 (example)</span></li>
          </ul>
          <div className="cf-meter-label"><span>Neuron Budget Today</span><b>{neuronPct}% of guard</b></div>
          <div className="cf-meter" role="img" aria-label={`${neuronPct}% of daily neuron guard used`}>
            <div className="cf-meter-fill" style={{ width: `${neuronPct}%` }} />
          </div>
          <p className="cf-sub">Free pool 10,000 neurons a day; images capped 4,400, crew reserve 3,600, guard 8,000 — creation stays free.</p>
        </section>
        <GeminiCrewPanel {...gemini} />
      </div>
    </div>
  );
}

/** Gauges story surface: score rings at every band + neuron gauge + HUD. */
export function Gauges() {
  return (
    <div className="cf">
      <div className="cf-head"><h2>Score Gauges</h2><span className="cf-sub">80+ green · 65–79 amber · under 65 fire · no score is labelled, never blank</span></div>
      <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap", marginBottom: 18 }}>
        {[95, 82, 71, 44].map((s) => (
          <span key={s} style={{ textAlign: "center" }}><ScoreRing score={s} /><span className="cf-sub" style={{ display: "block" }}>{s}/100</span></span>
        ))}
        <span style={{ textAlign: "center" }}><ScoreRing score={null} /><span className="cf-sub" style={{ display: "block" }}>Held post</span></span>
      </div>
      <FactoryHud />
      <div className="cf-meter-label"><span>Neuron Budget Today</span><b>38% of guard</b></div>
      <div className="cf-meter" role="img" aria-label="38% of daily neuron guard used"><div className="cf-meter-fill" style={{ width: "38%" }} /></div>
    </div>
  );
}

/** Click-a-worker live console (existing Admin surface). */
export function WorkerConsole({ worker = "Editor", empty = false, filter = "all" }: {
  worker?: string; empty?: boolean; filter?: "all" | "MUSE" | "CF";
}) {
  const lines = empty ? [] : CONSOLE_LINES.filter((l) => filter === "all" || l.crew === filter);
  return (
    <div className="cf">
      <div className="cf-console" role="dialog" aria-label={`${worker} live console`}>
        <div className="cf-console-head">
          <span className="cf-live"><i /></span>
          <b>{worker} — Live Console</b>
          <span className="cf-crew cf-crew-Muse">Muse</span>
          <span className="cf-crew cf-crew-cloudflare">Cloudflare</span>
          <span className="cf-sub" style={{ marginLeft: "auto" }}>live · refreshes every 10s</span>
          <button type="button" className="cf-btn" aria-label="Close console">✕</button>
        </div>
        <div className="cf-console-log">
          {lines.length === 0
            ? <span className="cf-sub">No events yet{filter !== "all" ? " from this crew" : ""} — the feed fills as the crew works.</span>
            : lines.map((l, i) => (
              <div key={i} className="cf-console-line">
                <span className="cf-console-ts">{l.ts}</span>
                <span className={`cf-crew cf-crew-${l.crew === "CF" ? "cloudflare" : "Muse"}`}>{l.crew}</span>
                <span className="cf-console-event">{l.event}</span>
                <span>{l.detail}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Current interim drawer (live today): clickable card → plain summary +
 * Approve & Release / Send Back / Retire. Kept as the interim until the
 * v4 parked review passes TDD + E2E. This story is the "before" picture.
 */
export function CurrentDrawer({ item = PARKED_THREE[0] }: { item?: FactoryItem }) {
  return (
    <div className="cf">
      <p className="cf-sub" style={{ marginTop: 0 }}>Current interim drawer — plain text summary, three actions. Superseded by Parked Review v4.</p>
      <aside className="cf-drawer" aria-label={`Review ${item.title}`}>
        <span className="cf-cat" style={{ background: CAT_COLORS[item.category] ?? "#4a5d8a" }}>{item.category}</span>
        <h3 style={{ fontSize: 21, margin: "10px 0 6px", lineHeight: 1.2 }}>{item.title}</h3>
        <HoldChip item={item} />
        <p className="cf-sub">
          Score {item.score ?? "—"} · loop {item.loops ?? "—"} · keyword “{item.keyword}” · updated {item.updated}.
          Defect notes live in board history as prose — not highlighted in the post, and the
          full article cannot be read here. That gap is what v4 fixes.
        </p>
        <div className="cf-actions">
          <button type="button" className="cf-btn cf-btn-primary">Approve &amp; Release</button>
          <button type="button" className="cf-btn">Send Back</button>
          <button type="button" className="cf-btn">Retire</button>
        </div>
      </aside>
    </div>
  );
}

/** Bulk action bar for selected parked/held cards. Never bulk-silent. */
export function BulkBar({ count = 3 }: { count?: number }) {
  if (count === 0) return null;
  return (
    <div className="cf-bulk" role="region" aria-label="Bulk actions">
      <b>{count} selected</b>
      <button type="button" className="cf-btn">✎ AI Edit</button>
      <button type="button" className="cf-btn">↺ Resend To Editor</button>
      <button type="button" className="cf-btn cf-btn-primary">✓ Approve</button>
      <button type="button" className="cf-btn">◷ Schedule</button>
      <button type="button" className="cf-btn cf-btn-danger">Retire</button>
      <span className="cf-sub">Confirm sheet lists every post first · Publish Now is never bulk</span>
    </div>
  );
}

export function BulkConfirmSheet() {
  return (
    <div className="cf">
      <section className="cf-panel" aria-label="Bulk approve confirmation">
        <h3 style={{ marginLeft: 0 }}>Approve 3 Posts?</h3>
        <p className="cf-sub">Bulk Approve still runs check-content per post and reports refusals individually. Nothing here is silent.</p>
        <ul className="cf-rows">
          <li><span>Hard Gates Vs Wish Lists (82)</span><span className="cf-chip">✕ refused — missing hero + figure</span></li>
          <li><span>Broken Hiring Process (44)</span><span className="cf-chip">✕ refused — missing hero</span></li>
          <li><span>The Worst Time To Update Your Skills (Held)</span><span className="cf-chip">⚠ held by you — confirm release</span></li>
        </ul>
        <div className="cf-actions">
          <button type="button" className="cf-btn cf-btn-primary">Confirm Approve</button>
          <button type="button" className="cf-btn">Cancel</button>
        </div>
      </section>
      <BulkBar count={3} />
    </div>
  );
}
