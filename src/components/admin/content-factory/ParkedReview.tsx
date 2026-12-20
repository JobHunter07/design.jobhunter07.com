import React, { useState } from "react";
import "./content-factory.css";
import { HoldChip, ScoreRing } from "./ContentFactory";
import {
  HELD_NOTES, HIRING_CRITERIA_NOTES, HISTORY_ROWS, PARKED_THREE,
  type FactoryItem, type HoldNote,
} from "./data";

export type ReviewTab = "preview" | "notes" | "history" | "markdown";

/**
 * Mock v4 segmented tabs (Brian, 2026-12-19 9:26 PM): one segmented
 * control, four equal quarters, one line each — icon + label + sublabel,
 * active tab dark. No uneven pills, no wrapping text, at iPad width too.
 */
export function SegmentedTabs({ tab, onChange, noteCount }: {
  tab: ReviewTab; onChange: (t: ReviewTab) => void; noteCount: number;
}) {
  const tabs: { id: ReviewTab; icon: string; label: string; sub: string }[] = [
    { id: "preview", icon: "◉", label: "Preview", sub: "Entire post, as published" },
    { id: "notes", icon: "⚑", label: "Hold Notes", sub: `${noteCount} notes · highlighted in place` },
    { id: "history", icon: "↺", label: "History", sub: "Loops, scores, decisions" },
    { id: "markdown", icon: "</>", label: "Markdown", sub: "Source MDX + frontmatter" },
  ];
  return (
    <div className="cf-tabs" role="tablist" aria-label="Parked post review">
      {tabs.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
          className={`cf-tab${tab === t.id ? " is-active" : ""}`} onClick={() => onChange(t.id)}>
          <b>{t.icon} {t.label}</b><span>{t.sub}</span>
        </button>
      ))}
    </div>
  );
}

function MissingAsset({ n, what, detail }: { n: number; what: string; detail: string }) {
  return (
    <div className="cf-missing" role="note" aria-label={`Hold note ${n}: missing ${what}`}>
      ⚑ {n} · Missing {what} — blocks publish
      <small>{detail} Shown highlighted in place, never hidden and never a broken-image icon.</small>
    </div>
  );
}

/**
 * Mock v4 full-post preview (Brian, 2026-12-19 9:29 PM): the complete
 * article exactly as published, scrollable top to bottom — blog header,
 * category, title, byline/read time, hero position, every section,
 * Do This Today, Ask For Advice, FAQ (from frontmatter), share/feedback/
 * related footer, end-of-post marker. Nothing truncated, ever.
 * Example body copy stands in for the real MDX in Storybook.
 */
export function FullPostPreview({ item }: { item: FactoryItem }) {
  const held = item.holdKind === "held";
  return (
    <div className="cf-preview-scroll" aria-label="Full post preview, scrollable">
      <div className="cf-preview-banner"><span>Preview — not live</span><span>Draft · {item.slug}</span></div>
      <article className="cf-article">
        <p className="byline">blog.jobhunter07.com · {item.category}</p>
        <h1>{item.title}</h1>
        <p className="byline">By Brian Keith Davis · 7 min read · keyword “{item.keyword}”</p>
        <MissingAsset n={held ? 2 : 1} what="hero image"
          detail="No heroImage in frontmatter (true of all three parked posts, verified Dec 19)." />
        <p>
          {held
            ? "The worst time to update your skills is after you lose your job — when panic, bills, and a stale profile all arrive on the same day. This post makes the case for the quiet hunt: skills kept current while employed, so day one after a loss is a launch, not a rebuild."
            : <>Most job postings are wish lists wearing a hard hat. They demand <span className="cf-mark">five years of experience<sup>3</sup></span>, a degree, and three certifications — then wonder why nobody qualified applies. Hard gates are different: they are the few lines that actually decide whether a match can work.</>}
        </p>
        <div className="cf-callout"><b>Callout —</b> A hard gate fails fast and honestly. A wish list fails slowly and blames the seeker.</div>
        <h2>What A Hard Gate Actually Is</h2>
        <p>
          Canon has five: Pay, Remote, Contract Shape, Work Authorization, and Availability.
          Each one is checked before any Fit Score is computed, and a fail is never hidden.
          Everything else — depth, recency, seniority, preferences — is scored, not gated.
          {held ? " Training closes the scored gaps before they become emergencies." : ""}
        </p>
        <div className="cf-statrow">
          <div><b>5</b>Hard gates</div><div><b>80+</b>Gate-pass score</div><div><b>0–100</b>Fit Score</div>
        </div>
        <h2>Where Wish Lists Break The Match</h2>
        <p>
          A wish list mixes gates and preferences into one wall of text, so neither side can
          tell what is negotiable. The seeker self-rejects on a preference; the Talent Hunter
          never sees a strong match. <span className="cf-mark">One-and-done matching<sup>4</sup></span> exists
          to end exactly that guessing.
        </p>
        {!held ? (
          <MissingAsset n={2} what="figure"
            detail="/images/infographics/hiring-criteria.png does not exist on disk (verified Dec 19)." />
        ) : (
          <div className="cf-callout"><b>CompareCards / StatRow / Timeline —</b> every MDX component renders as on the live blog; an unknown component shows a highlighted “cannot preview” note, never silently vanishes.</div>
        )}
        <div className="cf-pullquote">“Either side hunts, neither is prey. The target is always the role.”</div>
        <h2>Scoring What Is Not A Gate</h2>
        <p>
          Past the gates, the Fit Score weighs gap coverage, depth and recency, seniority,
          preferences, and availability. Eighty or above earns a card; 65–79 goes to review;
          below 65 there is no match — and the seeker sees why, in plain language.
        </p>
        <div className="cf-keytakeaway"><b>Key Takeaway —</b> Gates decide if a match can exist. Scores decide how good it is. Never mix the two.</div>
        <h2>Do This Today</h2>
        <p>Take one live posting and sort every requirement into Gate or Scored. If a requirement cannot fail a match outright, it is not a gate — move it, score it, and say so in the posting.</p>
        <h2>Ask For Advice</h2>
        <p>Which requirement on your current posting would you defend as a true hard gate, and which ones are wishes? Tell us in the comments — reader questions feed the next post.</p>
        <div className="cf-faq">
          <h2 style={{ marginTop: 0 }}>Frequently Asked Questions</h2>
          <p><b>Rendered from frontmatter, exactly as live.</b></p>
          <p><b>What fails a hard gate?</b> Pay below floor, wrong location shape, wrong contract shape, no work authorization, or unavailable when needed.</p>
          <p><b>Does a high score override a gate?</b> No. Score alone never auto-releases a parked post or overrides a gate fail.</p>
        </div>
        <p className="byline">Share · Feedback · Related posts — footer renders as on the live blog.</p>
        <div className="cf-endmark">— End Of Post —</div>
      </article>
    </div>
  );
}

export function HoldNotes({ notes }: { notes: HoldNote[] }) {
  return (
    <div className="cf-notes" aria-label="Hold notes">
      {notes.map((note) => (
        <div key={note.n} className={`cf-note cf-note-${note.severity}`}>
          <b><span className="cf-note-num">{note.n}</span>{note.title}</b>
          <p>{note.detail}{note.anchor ? <> Anchored at: <b>{note.anchor}</b> — tap to scroll to the highlight in Preview.</> : null}</p>
        </div>
      ))}
    </div>
  );
}

export function ReviewHistory() {
  return (
    <table className="cf-history" aria-label="Post history">
      <thead><tr><th>When</th><th>Who</th><th>What Happened</th></tr></thead>
      <tbody>
        {HISTORY_ROWS.map((r, i) => (
          <tr key={i}><td>{r.when}</td><td>{r.who}</td><td>{r.what}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export function MarkdownSource({ item }: { item: FactoryItem }) {
  return (
    <pre className="cf-md" aria-label="Markdown source">{`---
title: "${item.title}"
category: "${item.category}"
keyword: "${item.keyword}"
draft: true
# heroImage: MISSING — blocks publish (hold note ${item.holdKind === "held" ? 2 : 1})
faq:
  - q: "What fails a hard gate?"
    a: "Pay, Remote, Contract Shape, Work Authorization, Availability."
---

<Callout>A hard gate fails fast and honestly.</Callout>

## What A Hard Gate Actually Is

Canon has five gates, checked before any Fit Score…

<Figure src="/images/infographics/hiring-criteria.png" />
{/* ⚑ hold note 2: file does not exist on disk */}

## Do This Today
…entire source, scrollable, nothing truncated…`}</pre>
  );
}

/** All eight Brian actions. Publish Now still runs check-content. */
export function ReviewActions({ item }: { item: FactoryItem }) {
  const [refusal, setRefusal] = useState(false);
  return (
    <div>
      <div className="cf-actions" aria-label="Review actions">
        <button type="button" className="cf-btn">✎ AI Edit</button>
        <button type="button" className="cf-btn">⌨ Manual Edit</button>
        <button type="button" className="cf-btn">↺ Resend To Editor</button>
        <button type="button" className="cf-btn cf-btn-primary">✓ Approve</button>
        <button type="button" className="cf-btn">◷ Schedule</button>
        <button type="button" className="cf-btn cf-btn-fire" onClick={() => setRefusal(true)}>Publish Now</button>
        <button type="button" className="cf-btn">Send Back</button>
        <button type="button" className="cf-btn cf-btn-danger">Retire</button>
      </div>
      <p className="cf-sub">
        Approve = gate-passed, releases on the next Publisher sweep. Schedule = date/time picker,
        shown on the card. Resend resets the loop count to 0 with a “Brian resent” history entry.
        Retire keeps the draft and history, restorable — no deletion.
      </p>
      {refusal ? (
        <div className="cf-refusal" role="alert">
          <b>Publish Now refused — check-content errors.</b> Brian&apos;s word overrides taste, not broken pages:
          <ul style={{ margin: "8px 0 0" }}>
            <li>Missing hero image (no heroImage in frontmatter)</li>
            {item.slug === "hard-gates-vs-wish-lists" ? <li>Missing figure file /images/infographics/hiring-criteria.png</li> : null}
          </ul>
          Fix the assets (AI Edit or Manual Edit), then Publish Now re-checks.
        </div>
      ) : null}
    </div>
  );
}

/**
 * Parked Post Review v4 (approved mock): drawer + equal one-line segmented
 * tabs + full-post scrollable preview + highlighted hold/missing-asset
 * notes + Held By Brian vs Parked + all eight actions.
 */
export function ParkedReview({ item = PARKED_THREE[0], initialTab = "preview" }: {
  item?: FactoryItem; initialTab?: ReviewTab;
}) {
  const [tab, setTab] = useState<ReviewTab>(initialTab);
  const notes = item.holdKind === "held" ? HELD_NOTES : HIRING_CRITERIA_NOTES;
  return (
    <div className="cf cf-review">
      <div className="cf-review-head">
        <div style={{ flex: 1, minWidth: 280 }}>
          <span className="cf-sub">{item.category} · keyword “{item.keyword}” · updated {item.updated}</span>
          <h2 className="cf-review-title">{item.title}</h2>
          <HoldChip item={item} />
        </div>
        <div style={{ textAlign: "center" }}>
          <ScoreRing score={item.score} />
          <span className="cf-sub" style={{ display: "block" }}>{item.score != null ? `Score ${item.score}/100` : "No score — held"}</span>
          {item.loops ? <span className="cf-sub" style={{ display: "block" }}>Loop {item.loops} of 3</span> : null}
        </div>
      </div>
      <SegmentedTabs tab={tab} onChange={setTab} noteCount={notes.length} />
      {tab === "preview" ? <FullPostPreview item={item} /> : null}
      {tab === "notes" ? <HoldNotes notes={notes} /> : null}
      {tab === "history" ? <ReviewHistory /> : null}
      {tab === "markdown" ? <MarkdownSource item={item} /> : null}
      <ReviewActions item={item} />
    </div>
  );
}
