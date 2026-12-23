import { useState, type CSSProperties, type ReactNode } from 'react';
import { theme } from '../../design/tokens/theme';

/* Ticket Pipeline mock (Brian go-ahead Dec 22, 2026, mock first).
 * Public submit wizard + reporter tracking + Brian admin dashboard,
 * ticket detail, and settings. Rules and baseline defaults come from
 * the approved triage strategy in JobHunter07/tickets: hard gates first,
 * then a 0-100 score with breakdown, most unique people first inside a
 * severity, 48-hour first-reply clock, 14-day reopen window, and every
 * rule configurable in settings. Sample data only; Ticket #1 is the
 * first real ticket (Benjamin, LinkedIn DM, first name only). */

const p = theme.light.palette;
const DEEP = '#1E3A2C';
const SAGE_TINT = '#DCE7D8';
const CREAM = '#F7F1E3';
const RED = '#B3261E';
const RED_BG = '#FDECEC';
const AMBER = '#8A5A12';
const AMBER_BG = '#FBF0D9';
const GREEN_BG = '#E4F0E2';

const font = "'DM Sans', system-ui, sans-serif";
const serif = "'DM Serif Display', Georgia, serif";

const page: CSSProperties = {
  background: p.bg, color: p.text, fontFamily: font,
  padding: 28, boxSizing: 'border-box', minHeight: '100%',
};
const card: CSSProperties = {
  background: p.surface, border: `1px solid ${p.border}`,
  borderRadius: 16, padding: 22, boxSizing: 'border-box',
};
const h1: CSSProperties = { fontFamily: serif, fontSize: 32, margin: '0 0 6px', lineHeight: 1.15 };
const h2: CSSProperties = { fontSize: 19, margin: '0 0 10px' };
const muted: CSSProperties = { color: p.mutedText };
const label: CSSProperties = { display: 'block', fontWeight: 700, margin: '16px 0 6px' };
const input: CSSProperties = {
  width: '100%', padding: '12px 14px', borderRadius: 10, fontSize: 16,
  border: `1px solid ${p.border}`, boxSizing: 'border-box', fontFamily: font,
  background: p.surface, color: p.text,
};
const primaryBtn: CSSProperties = {
  padding: '13px 26px', borderRadius: 10, border: 'none', cursor: 'pointer',
  background: p.secondary, color: '#FFFFFF', fontWeight: 700, fontSize: 16, fontFamily: font,
};
const ghostBtn: CSSProperties = {
  padding: '12px 20px', borderRadius: 10, cursor: 'pointer', fontFamily: font,
  border: `1px solid ${p.border}`, background: p.surface, color: p.text,
  fontWeight: 600, fontSize: 15,
};

function CompassMark() {
  return (
    <span aria-hidden="true" style={{
      width: 44, height: 44, borderRadius: 10, background: DEEP, flex: 'none',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg viewBox="0 0 24 24" width="28" height="28">
        <circle cx="12" cy="12" r="9" fill="none" stroke={CREAM} strokeWidth="1.6" />
        <polygon points="12,4.5 14.6,12 12,19.5 9.4,12" fill={p.secondary} />
        <polygon points="4.5,12 12,9.4 19.5,12 12,14.6" fill={CREAM} opacity="0.85" />
        <circle cx="12" cy="12" r="1.7" fill={DEEP} />
      </svg>
    </span>
  );
}

export function SupportLockup({ subline }: { subline: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 22 }}>
      <CompassMark />
      <div>
        <div style={{ fontWeight: 800, fontSize: 21, lineHeight: 1.1 }}>JobHunter07</div>
        <div style={{ ...muted, fontSize: 13, fontWeight: 600, letterSpacing: 0.4 }}>{subline}</div>
      </div>
    </div>
  );
}

function Pill({ children, bg, fg }: { children: ReactNode; bg: string; fg: string }) {
  return (
    <span style={{
      display: 'inline-block', padding: '2px 9px', borderRadius: 999,
      background: bg, color: fg, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

function SeverityPill({ sev }: { sev: string }) {
  if (sev === 'P0') return <Pill bg={RED} fg="#FFFFFF">P0 · Harm Now</Pill>;
  if (sev === 'P1') return <Pill bg={RED_BG} fg={RED}>P1 · Blocked</Pill>;
  if (sev === 'P2') return <Pill bg={AMBER_BG} fg={AMBER}>P2 · Degraded</Pill>;
  return <Pill bg={SAGE_TINT} fg={DEEP}>P3 · Minor</Pill>;
}

/* ---------------- Sample data ---------------- */

export interface ScorePart { name: string; got: number; max: number }
export interface SampleTicket {
  id: number; title: string; type: string; sev: string; source: string;
  people: number; score: number; clock: string; clockState: 'ok' | 'risk' | 'breach' | 'paused';
  parts: ScorePart[]; note?: string;
}

const parts = (people: number, velocity: number, age: number, journey: number, quick: number, conf: number): ScorePart[] => [
  { name: 'People Affected', got: people, max: 40 },
  { name: 'Velocity', got: velocity, max: 15 },
  { name: 'Age / Clock', got: age, max: 15 },
  { name: 'Journey Value', got: journey, max: 15 },
  { name: 'Quick Win', got: quick, max: 10 },
  { name: 'Confidence', got: conf, max: 5 },
];

export const TICKET_ONE: SampleTicket = {
  id: 1, title: 'Bounty Landing Promise Cards: Near-White Text On White Cards',
  type: 'Bug', sev: 'P2', source: 'LinkedIn DM', people: 1, score: 34,
  clock: 'First Reply In 4h 12m', clockState: 'ok',
  parts: parts(4, 3, 2, 10, 10, 5),
  note: 'Quick-Win Slot · Contrast Fix, Under 1 Hour',
};

const NOW: SampleTicket[] = [
  {
    id: 2, title: 'Sign-In Loop After Changing Password On Hunt', type: 'Account', sev: 'P1',
    source: 'Public Form', people: 9, score: 72, clock: 'First Reply Due In 6h', clockState: 'risk',
    parts: parts(26, 15, 5, 15, 6, 5), note: 'Velocity Spike · 5 New Reporters Today',
  },
  {
    id: 9, title: 'Need Posting Rejects A Valid Pay Range On Bounty', type: 'Bug', sev: 'P1',
    source: 'Public Form', people: 6, score: 63, clock: 'First Reply In 2h 40m', clockState: 'ok',
    parts: parts(26, 8, 5, 15, 6, 3), note: 'Blocks Talent Hunters Posting A Need',
  },
];
const NEXT: SampleTicket[] = [
  {
    id: 7, title: 'Wizard Step Overlaps The Continue Button On iPad', type: 'Bug', sev: 'P2',
    source: 'Clarity Signal', people: 22, score: 71, clock: 'First Reply In 9h 05m', clockState: 'ok',
    parts: parts(34, 8, 10, 10, 6, 3), note: 'Most People In P2 · Leads Its Severity',
  },
  {
    id: 10, title: 'Match Card Lists A Skill The Seeker Never Claimed', type: 'Matching', sev: 'P2',
    source: 'Public Form', people: 6, score: 66, clock: 'First Reply Due In 11h', clockState: 'risk',
    parts: parts(26, 15, 5, 15, 2, 3), note: 'Velocity Spike · Gate Or Scoring Change Needs Brian',
  },
];
const LATER: SampleTicket[] = [
  {
    id: 11, title: 'Blog Post Source Link Lands On The Wrong Article', type: 'Bug', sev: 'P3',
    source: 'Slack', people: 2, score: 48, clock: 'First Reply In 1d 3h', clockState: 'ok',
    parts: parts(10, 3, 10, 10, 10, 5),
  },
  {
    id: 12, title: 'Slack Invite Link Expired On The Join Page', type: 'Bug', sev: 'P2',
    source: 'Public Form', people: 3, score: 45, clock: 'First Reply In 20h', clockState: 'ok',
    parts: parts(18, 3, 5, 10, 6, 3), note: 'Fix The Link Everywhere It Appears',
  },
];
const WATCH: SampleTicket[] = [
  TICKET_ONE,
  {
    id: 14, title: 'Email Digest When New Matches Land', type: 'Feature Request', sev: 'P3',
    source: 'Feedback Votes', people: 60, score: 38, clock: 'Votes, Not A Clock', clockState: 'ok',
    parts: parts(10, 8, 10, 5, 2, 3), note: '60 Votes · Nobody Blocked · Never Jumps P1',
  },
];
const NEEDS_BRIAN: SampleTicket[] = [
  {
    id: 5, title: 'Charged For Founding Member, No Access Yet', type: 'Billing', sev: 'P0',
    source: 'Public Form', people: 3, score: 68, clock: 'Brian Alerted · 38m Ago', clockState: 'risk',
    parts: parts(18, 15, 5, 15, 10, 5), note: 'Money Gate · Brian Approves Any Money Movement',
  },
  {
    id: 15, title: 'Delete My Account And All Of My Data', type: 'Privacy', sev: 'P1',
    source: 'Public Form', people: 1, score: 35, clock: 'Legal Clock · Day 1', clockState: 'ok',
    parts: parts(4, 3, 2, 15, 6, 5), note: 'Legal Gate · Ticket-Only, Nothing Public',
  },
];
const NEEDS_USER: SampleTicket[] = [
  {
    id: 16, title: 'Match Card Looks Wrong, Screenshot Asked For', type: 'Matching', sev: 'P2',
    source: 'X', people: 1, score: 24, clock: 'Clock Paused After Our Ask', clockState: 'paused',
    parts: parts(4, 3, 5, 10, 2, 0), note: 'One Clear Ask Sent · Two Nudges, Then Park',
  },
];

function ScoreBars({ ticket, compact }: { ticket: SampleTicket; compact?: boolean }) {
  return (
    <div>
      {ticket.parts.map((part) => (
        <div key={part.name} style={{
          display: 'grid', gridTemplateColumns: compact ? '104px 1fr 44px' : '150px 1fr 56px',
          gap: 8, alignItems: 'center', fontSize: compact ? 11.5 : 13.5, margin: '3px 0',
        }}>
          <span style={muted}>{part.name}</span>
          <span style={{ height: 8, borderRadius: 99, background: p.bg, border: `1px solid ${p.border}`, overflow: 'hidden' }}>
            <span style={{
              display: 'block', height: '100%', width: `${(part.got / part.max) * 100}%`,
              background: part.got / part.max >= 0.65 ? p.primary : p.secondary,
            }} />
          </span>
          <span style={{ fontWeight: 700, textAlign: 'right' }}>{part.got}/{part.max}</span>
        </div>
      ))}
    </div>
  );
}

function clockColor(state: SampleTicket['clockState']) {
  if (state === 'breach') return RED;
  if (state === 'risk') return AMBER;
  if (state === 'paused') return p.mutedText;
  return p.primary;
}

/* ---------------- Public submit wizard: one thing per screen ---------------- */

export type WizardStep = 'who' | 'type' | 'what' | 'tell-once' | 'done';
const STEP_ORDER: WizardStep[] = ['who', 'type', 'what', 'tell-once', 'done'];
const STEP_NAMES: Record<WizardStep, string> = {
  who: 'Who Are You', type: 'What Kind Of Ticket', what: 'What Happened',
  'tell-once': 'Tell Us Once', done: 'Track It Live',
};

const TICKET_TYPES = [
  { name: 'Bug', plain: 'Something is broken or looks wrong.' },
  { name: 'Account', plain: 'Sign-in, password, or your profile.' },
  { name: 'Billing', plain: 'Charges, plans, or a refund.' },
  { name: 'Matching', plain: 'Match cards, gates, or fit score.' },
  { name: 'Feature Request', plain: 'An idea that would help you.' },
  { name: 'Question', plain: 'How do I do something?' },
  { name: 'Internal', plain: 'Brian or Tom filed this one.' },
  { name: 'Privacy', plain: 'Your data, deletion, or safety.' },
];

const CONTACT_METHODS = [
  { name: 'Email', plain: 'Preferred. Fastest updates, straight to your inbox.' },
  { name: 'LinkedIn', plain: 'We reply in the same LinkedIn thread.' },
  { name: 'X', plain: 'We reply in the same X thread.' },
  { name: 'Slack', plain: 'We reply in the JobHunter07 Slack.' },
];

function WizardShell({ step, children }: { step: WizardStep; children: ReactNode }) {
  const idx = STEP_ORDER.indexOf(step);
  return (
    <div style={page}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <SupportLockup subline="Support · Tell Us Once" />
        <div aria-label={`Step ${idx + 1} of 5: ${STEP_NAMES[step]}`} style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
          {STEP_ORDER.map((s, i) => (
            <span key={s} style={{
              flex: 1, height: 8, borderRadius: 99,
              background: i <= idx ? p.secondary : SAGE_TINT,
            }} />
          ))}
        </div>
        <p style={{ ...muted, fontWeight: 700, margin: '0 0 4px', fontSize: 13, letterSpacing: 0.5 }}>
          STEP {idx + 1} OF 5 · {STEP_NAMES[step].toUpperCase()}
        </p>
        {children}
        <p style={{ ...muted, fontSize: 13.5, marginTop: 18 }}>
          A human reads every ticket. First reply within 48 hours, and you can
          watch it move the whole way.
        </p>
      </div>
    </div>
  );
}

export function SubmitWizard({ step: startStep = 'who' }: { step?: WizardStep }) {
  const [step, setStep] = useState<WizardStep>(startStep);
  const [contact, setContact] = useState('Email');
  const [type, setType] = useState('Bug');
  const [site, setSite] = useState('Bounty');
  const idx = STEP_ORDER.indexOf(step);
  const next = () => setStep(STEP_ORDER[Math.min(idx + 1, STEP_ORDER.length - 1)]);
  const back = () => setStep(STEP_ORDER[Math.max(idx - 1, 0)]);

  const choiceCard = (selected: boolean): CSSProperties => ({
    textAlign: 'left', width: '100%', padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
    fontFamily: font, boxSizing: 'border-box',
    border: `2px solid ${selected ? p.secondary : p.border}`,
    background: selected ? CREAM : p.surface, color: p.text,
  });

  return (
    <WizardShell step={step}>
      <div style={card}>
        {step === 'who' && (
          <>
            <h1 style={h1}>Who Are You?</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              Just enough for us to reply. No phone number needed, ever, and we
              only use this to answer this ticket.
            </p>
            <label style={label} htmlFor="tp-first-name">Your First Name</label>
            <input id="tp-first-name" style={input} placeholder="Benjamin" autoComplete="given-name" />
            <span style={label}>How Should We Reply?</span>
            <div style={{ display: 'grid', gap: 10 }}>
              {CONTACT_METHODS.map((m) => (
                <button key={m.name} type="button" aria-pressed={contact === m.name}
                  onClick={() => setContact(m.name)} style={choiceCard(contact === m.name)}>
                  <strong style={{ fontSize: 16 }}>{m.name}</strong>
                  {m.name === 'Email' && <> <Pill bg={p.secondary} fg="#FFFFFF">Preferred</Pill></>}
                  <div style={{ ...muted, fontSize: 14, marginTop: 2 }}>{m.plain}</div>
                </button>
              ))}
            </div>
            {contact === 'Email' && (
              <>
                <label style={label} htmlFor="tp-email">Email Address</label>
                <input id="tp-email" style={input} type="email" placeholder="you@domain.com" autoComplete="email" />
              </>
            )}
            {contact !== 'Email' && (
              <p style={{ ...muted, fontSize: 14 }}>
                No address to type. Your tracking link below is your ticket, and
                we answer in the {contact} thread you started.
              </p>
            )}
          </>
        )}

        {step === 'type' && (
          <>
            <h1 style={h1}>What Kind Of Ticket Is This?</h1>
            <p style={{ ...muted, marginTop: 0 }}>Pick the closest one. We sort out the rest.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {TICKET_TYPES.map((t) => (
                <button key={t.name} type="button" aria-pressed={type === t.name}
                  onClick={() => setType(t.name)} style={choiceCard(type === t.name)}>
                  <strong style={{ fontSize: 16 }}>{t.name}</strong>
                  <div style={{ ...muted, fontSize: 13.5, marginTop: 2 }}>{t.plain}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'what' && (
          <>
            <h1 style={h1}>What Happened?</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              In your own words. What you expected, and what you got instead.
            </p>
            <span style={label}>Where Were You?</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Hunt', 'Bounty', 'Blog', 'Root', 'Somewhere Else'].map((s) => (
                <button key={s} type="button" aria-pressed={site === s} onClick={() => setSite(s)}
                  style={{
                    ...ghostBtn, padding: '9px 16px',
                    border: `2px solid ${site === s ? p.secondary : p.border}`,
                    background: site === s ? CREAM : p.surface,
                  }}>{s}</button>
              ))}
            </div>
            <label style={label} htmlFor="tp-what">Tell Us What Happened</label>
            <textarea id="tp-what" style={{ ...input, minHeight: 130, resize: 'vertical' }}
              defaultValue="The promise cards on the Bounty landing page have near-white text on white cards. I can barely read them." />
            <button type="button" style={{ ...ghostBtn, marginTop: 14 }}>
              Add A Screenshot (Helps, Never Required)
            </button>
          </>
        )}

        {step === 'tell-once' && (
          <>
            <h1 style={h1}>Tell Us Once. We Handle The Rest.</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              No repeating yourself. No chasing us for news. We track it, fix
              it, and tell you when it is done.
            </p>
            <div style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: 12, padding: 16 }}>
              <p style={{ margin: '0 0 8px' }}><strong>{type}</strong> · {site} · Reply By {contact}</p>
              <p style={{ margin: 0 }}>
                The promise cards on the Bounty landing page have near-white text
                on white cards. I can barely read them.
              </p>
            </div>
            <ul style={{ lineHeight: 1.7, paddingLeft: 20, margin: '16px 0 0' }}>
              <li>First reply from a human within <strong>48 hours</strong>.</li>
              <li>One tracking link that shows every step, live.</li>
              <li>If it is not fixed, reopen it with one tap for 14 days.</li>
            </ul>
          </>
        )}

        {step === 'done' && (
          <>
            <h1 style={h1}>Ticket #17 Is In. Track It Live.</h1>
            <p style={{ ...muted, marginTop: 0 }}>
              Thanks, Benjamin. This link is your ticket. Bookmark it, and watch
              it move. We reply within 48 hours.
            </p>
            <div style={{
              display: 'flex', gap: 8, alignItems: 'center', background: p.bg,
              border: `1px solid ${p.border}`, borderRadius: 12, padding: 12,
            }}>
              <code style={{ flex: 1, fontSize: 14, overflowWrap: 'anywhere' }}>
                ticket.jobhunter07.com/t/17
              </code>
              <button type="button" style={{ ...ghostBtn, padding: '8px 14px' }}>Copy Link</button>
            </div>
            <StatusTimeline current={0} />
          </>
        )}

        {step !== 'done' && (
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            {idx > 0 && <button type="button" onClick={back} style={ghostBtn}>Back</button>}
            <button type="button" onClick={next} style={{ ...primaryBtn, marginLeft: 'auto' }}>
              {step === 'tell-once' ? 'Send My Ticket' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </WizardShell>
  );
}

function StatusTimeline({ current }: { current: number }) {
  const stages = ['Received', 'Triaged', 'Working On It', 'Resolved'];
  return (
    <ol style={{ listStyle: 'none', padding: 0, margin: '20px 0 0' }}>
      {stages.map((s, i) => (
        <li key={s} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '7px 0' }}>
          <span aria-hidden="true" style={{
            width: 26, height: 26, borderRadius: 99, flex: 'none', fontSize: 13, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: i < current ? p.primary : i === current ? p.secondary : SAGE_TINT,
            color: i <= current ? '#FFFFFF' : DEEP,
          }}>{i < current ? '✓' : i + 1}</span>
          <span style={{ fontWeight: i === current ? 800 : 500, color: i > current ? p.mutedText : p.text }}>
            {s}{i === current ? ' · You Are Here' : ''}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Reporter tracking page ---------------- */

export function TrackingPage({ state = 'working' }: { state?: 'working' | 'resolved' }) {
  const resolved = state === 'resolved';
  return (
    <div style={page}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <SupportLockup subline="Support · Your Ticket" />
        <div style={card}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
            <Pill bg={SAGE_TINT} fg={DEEP}>Bug</Pill>
            <Pill bg={resolved ? GREEN_BG : AMBER_BG} fg={resolved ? DEEP : AMBER}>
              {resolved ? 'Resolved · Waiting For Your Word' : 'Working On It'}
            </Pill>
          </div>
          <h1 style={{ ...h1, marginTop: 14 }}>
            Bounty Landing Promise Cards: Near-White Text On White Cards
          </h1>
          <p style={{ ...muted, marginTop: 0 }}>
            Hi Benjamin. You told us once, on LinkedIn. Here is everything that
            has happened since, and what happens next.
          </p>
          <StatusTimeline current={resolved ? 3 : 2} />

          <h2 style={{ ...h2, marginTop: 26 }}>Replies From A Human</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: 12, padding: 14 }}>
              <p style={{ margin: '0 0 4px' }}>
                <strong>Tom</strong> <span style={muted}>· Dec 22, 9:44 PM ET · First Reply, 4h 12m After You Wrote</span>
              </p>
              <p style={{ margin: 0 }}>
                You are right, Benjamin, thank you. The promise cards are
                near-white text on white. We reproduced it, it is Ticket #1 in
                our pipeline, and the contrast fix is queued as a quick win.
                We will tell you here the moment it is live.
              </p>
            </div>
            {resolved && (
              <div style={{ background: GREEN_BG, border: `1px solid ${p.border}`, borderRadius: 12, padding: 14 }}>
                <p style={{ margin: '0 0 4px' }}>
                  <strong>Brian</strong> <span style={muted}>· Dec 24, 11:02 AM ET</span>
                </p>
                <p style={{ margin: 0 }}>
                  Fixed and live. The promise cards now use dark text on white,
                  checked on desktop and iPad. Take a look and tell us if it
                  reads clean for you now.
                </p>
              </div>
            )}
          </div>

          <h2 style={{ ...h2, marginTop: 26 }}>Your Clock, In The Open</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5 }}>
            <tbody>
              {[
                ['Received', 'Dec 22, 2026 · 5:32 PM ET · LinkedIn DM'],
                ['First Reply', 'Dec 22, 2026 · 9:44 PM ET · 4h 12m, Inside Our 48-Hour Promise'],
                ['Resolved', resolved ? 'Dec 24, 2026 · 11:02 AM ET · 1d 17h 30m Total' : 'Not Yet · We Update This Page As It Moves'],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderTop: `1px solid ${p.border}` }}>
                  <td style={{ padding: '9px 8px 9px 0', fontWeight: 700, whiteSpace: 'nowrap' }}>{k}</td>
                  <td style={{ padding: '9px 0' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {resolved ? (
            <div style={{ marginTop: 22, background: CREAM, border: `1px solid ${p.border}`, borderRadius: 12, padding: 16 }}>
              <h2 style={h2}>Is It Fixed For You?</h2>
              <p style={{ marginTop: 0 }}>
                This ticket stays open for your word for 14 days. Day 3 of 14.
                If we hear nothing, it closes on its own, and your reopen link
                still works any time after that.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" style={primaryBtn}>It Is Fixed, Close It</button>
                <button type="button" style={ghostBtn}>Still Broken, Reopen</button>
              </div>
            </div>
          ) : (
            <p style={{ ...muted, marginTop: 20, fontSize: 14.5 }}>
              Something to add? Reply in the same LinkedIn thread, or right
              here. You never have to explain it twice.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Brian admin dashboard ---------------- */

function TicketCard({ ticket }: { ticket: SampleTicket }) {
  return (
    <article style={{ ...card, padding: 14, borderRadius: 12 }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        <Pill bg={DEEP} fg={CREAM}>#{ticket.id}</Pill>
        <SeverityPill sev={ticket.sev} />
        <Pill bg={SAGE_TINT} fg={DEEP}>{ticket.type}</Pill>
        <span style={{ marginLeft: 'auto', fontWeight: 800, fontSize: 18 }}>
          {ticket.score}<span style={{ ...muted, fontSize: 12, fontWeight: 600 }}>/100</span>
        </span>
      </div>
      <h3 style={{ fontSize: 15.5, margin: '9px 0 6px', lineHeight: 1.35 }}>{ticket.title}</h3>
      <p style={{ ...muted, fontSize: 13, margin: '0 0 8px' }}>
        {ticket.source} · {ticket.people} {ticket.people === 1 ? 'Person' : 'People'} Affected
      </p>
      <ScoreBars ticket={ticket} compact />
      <p style={{ fontSize: 13, fontWeight: 700, color: clockColor(ticket.clockState), margin: '9px 0 0' }}>
        48-Hour Clock: {ticket.clock}
      </p>
      {ticket.note && <p style={{ ...muted, fontSize: 12.5, margin: '4px 0 0' }}>{ticket.note}</p>}
    </article>
  );
}

function Lane({ name, rule, tickets }: { name: string; rule: string; tickets: SampleTicket[] }) {
  return (
    <section aria-label={`${name} lane`} style={{ minWidth: 300, flex: '1 1 300px' }}>
      <h2 style={{ ...h2, marginBottom: 2 }}>
        {name} <span style={{ ...muted, fontSize: 14, fontWeight: 600 }}>· {tickets.length}</span>
      </h2>
      <p style={{ ...muted, fontSize: 12.5, margin: '0 0 10px' }}>{rule}</p>
      <div style={{ display: 'grid', gap: 12 }}>
        {tickets.map((t) => <TicketCard key={t.id} ticket={t} />)}
      </div>
    </section>
  );
}

export function AdminDashboard() {
  const strip: [string, string, string][] = [
    ['Open Tickets', '14', 'Across 6 Lanes'],
    ['P0 / P1', '4', '1 P0 Money Gate'],
    ['48-Hour Breaches', '1', '2 More At Risk'],
    ['Median First Reply', '6h 20m', 'Promise: 48 Hours'],
    ['Median Resolution', '2.1 Days', 'P1 Median: 1.2 Days'],
  ];
  return (
    <div style={page}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SupportLockup subline="Support Admin · Brian Only" />
        <div style={{ display: 'flex', gap: 14, alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h1 style={h1}>Ticket Pipeline</h1>
          <p style={{ ...muted, margin: 0 }}>
            Hard gates first, then score. Inside a severity, the issue hitting
            the most people goes first.
          </p>
          <button type="button" style={{ ...ghostBtn, marginLeft: 'auto' }}>Settings</button>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 12, margin: '18px 0 26px',
        }}>
          {strip.map(([name, value, sub]) => (
            <div key={name} style={{ ...card, padding: 16, borderTop: `4px solid ${name.includes('Breach') ? RED : p.primary}` }}>
              <div style={{ ...muted, fontSize: 12.5, fontWeight: 700, letterSpacing: 0.4 }}>{name.toUpperCase()}</div>
              <div style={{ fontSize: 30, fontWeight: 800, margin: '2px 0' }}>{value}</div>
              <div style={{ ...muted, fontSize: 13 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Lane name="Now" rule="Gates + 80 And Up · Max 5 Active, Pull Only" tickets={NOW} />
          <Lane name="Next" rule="Score 65-79 · Ready When A Now Slot Frees" tickets={NEXT} />
          <Lane name="Later" rule="Score 40-64 · Reviewed Weekly" tickets={LATER} />
          <Lane name="Watch" rule="Under 40 + Feature Requests Gathering Votes" tickets={WATCH} />
          <Lane name="Needs Brian" rule="Money, Legal, Pricing, Deletions, Pins" tickets={NEEDS_BRIAN} />
          <Lane name="Needs User" rule="Waiting On Info · Clock Pauses After A Clear Ask" tickets={NEEDS_USER} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginTop: 28 }}>
          <section style={card} aria-label="Source mix">
            <h2 style={h2}>Where Tickets Come From</h2>
            {[
              ['Public Form', 38], ['Clarity / Tom Internal', 21], ['LinkedIn DM', 17],
              ['Feedback Votes', 12], ['Slack', 8], ['X', 4],
            ].map(([name, pct]) => (
              <div key={name as string} style={{
                display: 'grid', gridTemplateColumns: '170px 1fr 44px', gap: 8,
                alignItems: 'center', fontSize: 13.5, margin: '5px 0',
              }}>
                <span style={muted}>{name}</span>
                <span style={{ height: 10, borderRadius: 99, background: p.bg, border: `1px solid ${p.border}`, overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: `${pct}%`, background: p.primary }} />
                </span>
                <span style={{ fontWeight: 700, textAlign: 'right' }}>{pct}%</span>
              </div>
            ))}
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Every source lands in the same pipeline, with its channel and
              timing on the ticket.
            </p>
          </section>

          <section style={card} aria-label="Timing stats">
            <h2 style={h2}>Timing, Honest Numbers</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ textAlign: 'left' }}>
                  <th style={{ padding: '6px 8px 6px 0' }}>Severity</th>
                  <th style={{ padding: '6px 8px' }}>First Reply Median / P90</th>
                  <th style={{ padding: '6px 0' }}>Resolution Median / P90</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['P0', '22m / 1h 10m', '9h / 1.4 Days'],
                  ['P1', '3h 05m / 19h', '1.2 Days / 3.8 Days'],
                  ['P2', '7h 40m / 31h', '2.6 Days / 6.1 Days'],
                  ['P3', '12h / 44h', '4.0 Days / 9.5 Days'],
                ].map(([sev, reply, res]) => (
                  <tr key={sev} style={{ borderTop: `1px solid ${p.border}` }}>
                    <td style={{ padding: '7px 8px 7px 0', fontWeight: 800 }}>{sev}</td>
                    <td style={{ padding: '7px 8px' }}>{reply}</td>
                    <td style={{ padding: '7px 0' }}>{res}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Aging: 9 under 48 hours, 3 at 2-7 days, 2 over 7 days.
              Reopen rate 6%. Oldest Now ticket: 1d 4h.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Ticket detail (Brian admin) ---------------- */

export function TicketDetail() {
  const t = TICKET_ONE;
  const rows: [string, string][] = [
    ['Source Channel', 'LinkedIn DM'],
    ['Reporter', 'Benjamin (First Name Only On File)'],
    ['Contact Path', 'LinkedIn Thread · No Email On File'],
    ['Site / Surface', 'Bounty Landing Page, Promise Cards'],
    ['Received', 'Dec 22, 2026 · 5:32 PM ET'],
    ['Triaged', 'Dec 22, 2026 · 9:31 PM ET · 3h 59m After Receipt'],
    ['First Reply', 'Dec 22, 2026 · 9:44 PM ET · 4h 12m, Inside The 48-Hour Clock'],
    ['Reporter Notified', 'Dec 22, 2026 · 9:44 PM ET · Same LinkedIn Thread'],
    ['Resolved', 'Not Yet'],
    ['Reopened', 'Never · Reopen Window 14 Days After Resolution'],
  ];
  return (
    <div style={page}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <SupportLockup subline="Support Admin · Brian Only" />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <Pill bg={DEEP} fg={CREAM}>Ticket #1</Pill>
          <SeverityPill sev={t.sev} />
          <Pill bg={SAGE_TINT} fg={DEEP}>Bug</Pill>
          <Pill bg={AMBER_BG} fg={AMBER}>Watch Lane · Quick-Win Slot</Pill>
          <button type="button" style={{ ...ghostBtn, marginLeft: 'auto', padding: '9px 16px' }}>
            Pin To Now
          </button>
        </div>
        <h1 style={{ ...h1, marginTop: 14 }}>{t.title}</h1>
        <p style={{ ...muted, marginTop: 0, maxWidth: 760 }}>
          First real ticket in the pipeline. Benjamin reported near-white text
          on the white promise cards by LinkedIn DM. Reproduced from his
          description; contrast fix estimated under one hour.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: 16, marginTop: 20 }}>
          <section style={card} aria-label="Source and timing">
            <h2 style={h2}>Source And Timing</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k} style={{ borderTop: `1px solid ${p.border}` }}>
                    <td style={{ padding: '8px 10px 8px 0', fontWeight: 700, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{k}</td>
                    <td style={{ padding: '8px 0' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
              Every stage is timestamped in ET. Unknown stays blank, never guessed.
            </p>
          </section>

          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <section style={card} aria-label="Triage score breakdown">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <h2 style={{ ...h2, marginBottom: 0 }}>Triage Score</h2>
                <span style={{ fontSize: 30, fontWeight: 800 }}>{t.score}<span style={{ ...muted, fontSize: 14 }}>/100</span></span>
                <Pill bg={SAGE_TINT} fg={DEEP}>Band: Watch, Under 40</Pill>
              </div>
              <p style={{ ...muted, fontSize: 13.5 }}>
                No hard gate hit. One person affected keeps the score low, and
                that is honest. It still moves now through the quick-win slot:
                under an hour, low regression risk, first-impression surface.
              </p>
              <ScoreBars ticket={t} />
              <p style={{ ...muted, fontSize: 13, marginBottom: 0 }}>
                Bands: 80+ Now · 65-79 Next · 40-64 Later · Under 40 Watch.
                A score that cannot be explained does not move work.
              </p>
            </section>

            <section style={card} aria-label="Bot tags and claim">
              <h2 style={h2}>Who Is Working It</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <Pill bg={DEEP} fg={CREAM}>bot:tom · Claimed</Pill>
                <Pill bg={SAGE_TINT} fg={DEEP}>bot:qa · Verify After Fix</Pill>
                <Pill bg={SAGE_TINT} fg={DEEP}>Repo: bounty</Pill>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                <tbody>
                  {[
                    ['Claim', 'bot:tom · Dec 22, 9:47 PM ET'],
                    ['Lease Expires', 'In 42 Minutes · Renewed By Progress, Not By Silence'],
                    ['If Lease Expires', 'Ticket Returns To Its Lane, Nobody Else Touches It Meanwhile'],
                    ['GitHub', 'Issue Linked In JobHunter07/bounty · Stays Open For Brian Review'],
                    ['Close Rule', 'No Bot Closes Its Own Ticket · Verification + Benjamin Confirm'],
                  ].map(([k, v]) => (
                    <tr key={k} style={{ borderTop: `1px solid ${p.border}` }}>
                      <td style={{ padding: '8px 10px 8px 0', fontWeight: 700, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{k}</td>
                      <td style={{ padding: '8px 0' }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Settings: every rule configurable ---------------- */

function SettingRow({ name, plain, children }: { name: string; plain: string; children: ReactNode }) {
  return (
    <div style={{
      display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap',
      padding: '11px 0', borderTop: `1px solid ${p.border}`,
    }}>
      <div style={{ flex: '1 1 300px' }}>
        <div style={{ fontWeight: 700 }}>{name}</div>
        <div style={{ ...muted, fontSize: 13 }}>{plain}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>
    </div>
  );
}

function Num({ value, unit, ariaLabel }: { value: number; unit?: string; ariaLabel: string }) {
  return (
    <label style={{ display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 14 }}>
      <input type="number" defaultValue={value} aria-label={ariaLabel}
        style={{ ...input, width: 78, padding: '8px 10px', fontSize: 15 }} />
      {unit && <span style={muted}>{unit}</span>}
    </label>
  );
}

function Toggle({ on, ariaLabel }: { on: boolean; ariaLabel: string }) {
  const [state, setState] = useState(on);
  return (
    <button type="button" role="switch" aria-checked={state} aria-label={ariaLabel}
      onClick={() => setState(!state)}
      style={{
        width: 56, height: 30, borderRadius: 99, border: 'none', cursor: 'pointer',
        background: state ? p.primary : p.border, position: 'relative', flex: 'none',
      }}>
      <span style={{
        position: 'absolute', top: 3, left: state ? 29 : 3, width: 24, height: 24,
        borderRadius: 99, background: '#FFFFFF', transition: 'left 120ms ease',
      }} />
    </button>
  );
}

function Select({ value, options, ariaLabel }: { value: string; options: string[]; ariaLabel: string }) {
  return (
    <select defaultValue={value} aria-label={ariaLabel}
      style={{ ...input, width: 'auto', padding: '8px 10px', fontSize: 14.5 }}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function SettingsSection({ title, plain, children }: { title: string; plain: string; children: ReactNode }) {
  return (
    <section style={{ ...card, marginTop: 16 }} aria-label={title}>
      <h2 style={{ ...h2, marginBottom: 2 }}>{title}</h2>
      <p style={{ ...muted, margin: '0 0 6px', fontSize: 14 }}>{plain}</p>
      {children}
    </section>
  );
}

export function TicketSettings() {
  return (
    <div style={page}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <SupportLockup subline="Support Admin · Brian Only" />
        <h1 style={h1}>Ticket Settings</h1>
        <p style={{ ...muted, marginTop: 0, maxWidth: 720 }}>
          Every rule is a setting. The values below are the approved baseline
          defaults; Brian can change any of them here, and nothing is buried
          in code.
        </p>
        <div style={{
          background: CREAM, border: `1px solid ${p.border}`, borderRadius: 12,
          padding: '12px 16px', fontSize: 14,
        }}>
          <strong>Settings Version 7</strong> · Last changed by Brian, Dec 22, 2026.
          Every change is versioned and audited, and each ticket keeps the
          rules it was triaged under. <a href="#history" style={{ color: p.secondary, fontWeight: 700 }}>View Change History</a>
        </div>

        <SettingsSection title="Triage Score Weights"
          plain="Inside a severity, tickets rank by this score. People affected carries the most weight. Weights must add to 100.">
          <SettingRow name="People Affected" plain="Unique people in the cluster. Feedback votes add up to +6 inside this cap.">
            <Num value={40} unit="of 100" ariaLabel="People affected weight" />
          </SettingRow>
          <SettingRow name="Velocity" plain="New unique reporters in 24 hours against the cluster baseline.">
            <Num value={15} unit="of 100" ariaLabel="Velocity weight" />
          </SettingRow>
          <SettingRow name="Age / Clock" plain="Oldest waiting ticket in the cluster. A 48-hour breach earns the full weight.">
            <Num value={15} unit="of 100" ariaLabel="Age and clock weight" />
          </SettingRow>
          <SettingRow name="Journey Value" plain="Blocks a core journey or conversion scores highest. Seekers are never discounted for being free.">
            <Num value={15} unit="of 100" ariaLabel="Journey value weight" />
          </SettingRow>
          <SettingRow name="Quick Win" plain="Fix under one hour with low regression risk scores highest.">
            <Num value={10} unit="of 100" ariaLabel="Quick win weight" />
          </SettingRow>
          <SettingRow name="Confidence" plain="Reproduced with evidence scores highest. Low confidence routes to Needs User, not a bot.">
            <Num value={5} unit="of 100" ariaLabel="Confidence weight" />
          </SettingRow>
          <p style={{ fontWeight: 700, margin: '12px 0 0' }}>
            Total: 100 of 100 <Pill bg={GREEN_BG} fg={DEEP}>Balanced</Pill>
          </p>
        </SettingsSection>

        <SettingsSection title="Score Bands And Lanes"
          plain="Where a score lands. P0 and P1 hard gates override bands, always.">
          <SettingRow name="Now Band Starts At" plain="Gates plus this score and up. Bots pull from here.">
            <Num value={80} ariaLabel="Now band minimum score" />
          </SettingRow>
          <SettingRow name="Next Band Starts At" plain="Ready the moment a Now slot frees.">
            <Num value={65} ariaLabel="Next band minimum score" />
          </SettingRow>
          <SettingRow name="Later Band Starts At" plain="Reviewed weekly. Under this is Watch.">
            <Num value={40} ariaLabel="Later band minimum score" />
          </SettingRow>
          <SettingRow name="Expedite Limit" plain="Active P0 expedites at once. A second one needs Brian's explicit call.">
            <Num value={1} unit="active" ariaLabel="Expedite work in progress limit" />
          </SettingRow>
          <SettingRow name="Now Lane Limit" plain="Active clusters. Starting everything finishes nothing.">
            <Num value={5} unit="active" ariaLabel="Now lane work in progress limit" />
          </SettingRow>
          <SettingRow name="Next Lane Limit" plain="Ready clusters waiting for a Now slot.">
            <Num value={10} unit="ready" ariaLabel="Next lane limit" />
          </SettingRow>
          <SettingRow name="Pull Slot Mix" plain="Standard highest-ordered, quick wins, oldest anti-starvation, intangible prevention.">
            <Num value={60} unit="%" ariaLabel="Standard pull percentage" />
            <Num value={20} unit="%" ariaLabel="Quick win pull percentage" />
            <Num value={10} unit="%" ariaLabel="Oldest pull percentage" />
            <Num value={10} unit="%" ariaLabel="Intangible pull percentage" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Escalation"
          plain="When a cluster grows, it moves up a band and Brian hears about it.">
          <SettingRow name="People Thresholds" plain="Unique people crossing each line escalates one band.">
            <Num value={5} ariaLabel="First escalation threshold" />
            <Num value={10} ariaLabel="Second escalation threshold" />
            <Num value={25} ariaLabel="Third escalation threshold" />
            <span style={muted}>unique people</span>
          </SettingRow>
          <SettingRow name="Velocity Spike" plain="New reporters in a day, or a multiple of the cluster baseline.">
            <Num value={5} unit="per day" ariaLabel="Velocity spike reporters per day" />
            <Num value={3} unit="x baseline" ariaLabel="Velocity spike multiple" />
          </SettingRow>
          <SettingRow name="Reopen Or Regression" plain="A fix that did not hold escalates one band and needs a regression test.">
            <Toggle on ariaLabel="Escalate on reopen or regression" />
          </SettingRow>
          <SettingRow name="Bot Lease Expired Twice" plain="Back to its lane, tagged needs approval, Brian told in the digest. Never a retry loop.">
            <Toggle on ariaLabel="Escalate after two expired bot leases" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Clocks And Reopen"
          plain="The promises reporters can see on their tracking page.">
          <SettingRow name="First Reply Promise" plain="A human first reply on every ticket, shown on the dashboard aging buckets.">
            <Num value={48} unit="hours" ariaLabel="First reply promise in hours" />
          </SettingRow>
          <SettingRow name="Reopen Window" plain="Resolved tickets wait for the reporter's word this long, then auto-close. The reopen link works any time after.">
            <Num value={14} unit="days" ariaLabel="Reopen window in days" />
          </SettingRow>
          <SettingRow name="Gentle Nudge" plain="One nudge inside the reopen window, through the reporter's own contact path.">
            <Num value={7} unit="days in" ariaLabel="Reopen nudge day" />
          </SettingRow>
          <SettingRow name="Needs User Nudges" plain="After a clear ask, the clock pauses. This many nudges, then park with a reopen link.">
            <Num value={2} unit="nudges" ariaLabel="Needs user nudge count" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Bot Autonomy"
          plain="What each bot may do alone, and what waits for Brian. No bot closes its own ticket.">
          <SettingRow name="bot:qa" plain="Reproduce, add evidence, verify fixes. Never ships code.">
            <Select value="Verify Only" options={['Verify Only', 'Off']} ariaLabel="bot qa autonomy" />
          </SettingRow>
          <SettingRow name="bot:openhands" plain="Scoped fixes in one repo under proper process, PR plus tests.">
            <Select value="Fix With Verify Gate" options={['Fix With Verify Gate', 'Draft Only', 'Off']} ariaLabel="bot openhands autonomy" />
          </SettingRow>
          <SettingRow name="bot:tom" plain="Triage, cluster, draft replies, scoped fixes, confirm live.">
            <Select value="Triage And Fix" options={['Triage And Fix', 'Triage Only', 'Off']} ariaLabel="bot tom autonomy" />
          </SettingRow>
          <SettingRow name="human:brian" plain="Money, legal, pricing, deletions, public copy, pins. Always Brian.">
            <Pill bg={DEEP} fg={CREAM}>Always Brian</Pill>
          </SettingRow>
          <SettingRow name="Claim Lease Length" plain="One bot works a ticket at a time. An expired lease returns it to its lane.">
            <Num value={60} unit="minutes" ariaLabel="Claim lease length in minutes" />
          </SettingRow>
        </SettingsSection>

        <SettingsSection title="Routing By Type"
          plain="Where each ticket type goes first: lane, repo, and who picks it up.">
          {[
            ['Bug', 'Owning Repo By Surface', 'bot:tom'],
            ['Account', 'Ticket-Only First', 'bot:tom'],
            ['Billing', 'Needs Brian, Ticket-Only', 'human:brian'],
            ['Matching', 'Hunt + Plans, Brian Approves Gate Changes', 'bot:tom'],
            ['Feature Request', 'Feedback + Watch', 'human:brian'],
            ['Question', 'Answered At Triage', 'bot:tom'],
            ['Internal', 'Same Pipeline, Excluded From Public Counts', 'bot:tom'],
            ['Privacy', 'Needs Brian, Ticket-Only, Clock Tracked', 'human:brian'],
          ].map(([type, route, who]) => (
            <SettingRow key={type} name={type} plain={route}>
              <Select value={who} options={['bot:tom', 'bot:openhands', 'bot:qa', 'human:brian']}
                ariaLabel={`Routing owner for ${type}`} />
            </SettingRow>
          ))}
        </SettingsSection>

        <SettingsSection title="Notifications"
          plain="Who hears what, and when. Reporters are answered on their own contact path.">
          <SettingRow name="Reporter Updates" plain="Received, first reply, status changes, resolved, reopen nudge.">
            <Toggle on ariaLabel="Reporter update notifications" />
          </SettingRow>
          <SettingRow name="Brian Instant Alerts" plain="P0 and P1, 48-hour breach risk, and 5/10/25 threshold crossings.">
            <Toggle on ariaLabel="Brian instant alerts" />
          </SettingRow>
          <SettingRow name="Brian Daily Digest" plain="Now lane, breaches, threshold crossings, one message a day.">
            <Toggle on ariaLabel="Brian daily digest" />
            <Select value="8:00 AM ET" options={['7:00 AM ET', '8:00 AM ET', '9:00 AM ET']} ariaLabel="Daily digest time" />
          </SettingRow>
          <SettingRow name="Weekly Lane Review" plain="Later and Watch review, Won't Do proposals with plain reasons.">
            <Toggle on ariaLabel="Weekly lane review reminder" />
          </SettingRow>
        </SettingsSection>

        <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
          <button type="button" style={primaryBtn}>Save As Version 8</button>
          <button type="button" style={ghostBtn}>Restore Baseline Defaults</button>
          <p style={{ ...muted, fontSize: 13.5, margin: 'auto 0 auto auto' }}>
            Saving never rewrites history. Open tickets re-score under the new
            version, and the audit log says who changed what.
          </p>
        </div>
      </div>
    </div>
  );
}
