import React, { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import {
  themeToCssVars,
  type JhDensity, type JhFontPairing, type JhTheme,
} from '../../design/tokens/jh-theme';

/**
 * MCP section mocks for mcp.jobhunter07.com (Brian L4, Dec 23 2026,
 * Refs #16). Follows the Support/Themes patterns: shared --jh-* tokens
 * only, Balanced Stone default, presets + Dark, every color token is a
 * Storybook control, DM Serif Display / DM Sans, compass lockup with
 * MCP.JOBHUNTER07.COM subline, one thing per screen.
 *
 * Mock data is labelled on every screen. Key values are jh07_MOCK_…
 * fakes — never a real key.
 */

export interface McpThemeProps {
  canvas: string; card: string; recessed: string; border: string;
  ink: string; muted: string; cta: string; secondary: string;
  sage: string; ochre: string; plum: string;
  radius: number; density: JhDensity; font: JhFontPairing;
}

function toTheme(props: McpThemeProps): JhTheme {
  const { radius, density, font, ...tokens } = props;
  return { name: 'MCP Mock Theme', tokens, radius, density, font };
}

/* Material Symbols Outlined, inline SVG paths (no network font). */
const ICON_PATHS: Record<string, string> = {
  explore: 'M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1 1.1-.49 1.1-1.1-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z',
  key: 'M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z',
  bolt: 'M7 2v11h3v9l7-12h-4l4-8z',
  terminal: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10l4 4-4 4v-3l2-1-2-1v-3zm6 6h6v2h-6v-2z',
  book: 'M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z',
  history: 'M13 3a9 9 0 0 0-9 9H1l4 4 4-4H6a7 7 0 1 1 7 7 7 7 0 0 1-7-7H4a9 9 0 1 0 9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  search: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  arrow: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"
      data-material-icon={name}
      style={{ fill: 'currentColor', flex: 'none', verticalAlign: '-4px' }}>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

const pad = 'calc(20px * var(--jh-density))';
const cardStyle: CSSProperties = {
  background: 'var(--jh-card)', border: '1px solid var(--jh-border)',
  borderRadius: 'var(--jh-radius)', padding: pad, color: 'var(--jh-ink)',
};
const h1: CSSProperties = {
  fontFamily: 'var(--jh-font-display)', fontSize: 36, lineHeight: 1.12,
  margin: '0 0 10px', color: 'var(--jh-ink)', fontWeight: 400,
};
const h2: CSSProperties = {
  fontFamily: 'var(--jh-font-display)', fontSize: 24, lineHeight: 1.2,
  margin: '0 0 8px', color: 'var(--jh-ink)', fontWeight: 400,
};
const lede: CSSProperties = { color: 'var(--jh-muted)', fontSize: 17, lineHeight: 1.55, margin: '0 0 16px' };
const small: CSSProperties = { color: 'var(--jh-muted)', fontSize: 14, lineHeight: 1.5, margin: 0 };
const eyebrow: CSSProperties = {
  fontFamily: 'var(--jh-font-body)', fontSize: 12, fontWeight: 800, letterSpacing: '.14em',
  textTransform: 'uppercase', color: 'var(--jh-cta)', margin: '0 0 8px',
};
const primaryBtn: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '13px 24px', borderRadius: 999, border: '2px solid var(--jh-cta)',
  background: 'var(--jh-cta)', color: '#fff', fontWeight: 700, fontSize: 16,
  cursor: 'pointer', fontFamily: 'var(--jh-font-body)',
};
const ghostBtn: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '12px 22px', borderRadius: 999, cursor: 'pointer',
  border: '2px solid var(--jh-secondary)', background: 'transparent',
  color: 'var(--jh-secondary)', fontWeight: 700, fontSize: 15,
  fontFamily: 'var(--jh-font-body)',
};
const inputStyle: CSSProperties = {
  width: '100%', padding: '12px 14px', borderRadius: 12, fontSize: 16,
  border: '1px solid var(--jh-border)', boxSizing: 'border-box',
  background: 'var(--jh-card)', color: 'var(--jh-ink)',
  fontFamily: 'var(--jh-font-body)',
};
const codeStyle: CSSProperties = {
  background: 'var(--jh-recessed)', border: '1px solid var(--jh-border)',
  borderRadius: 12, padding: '14px 16px', fontSize: 13.5, lineHeight: 1.6,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  color: 'var(--jh-ink)', overflowX: 'auto', margin: 0, whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
};

function Pill({ children, tone = 'recessed' }: {
  children: ReactNode; tone?: 'recessed' | 'sage' | 'ochre' | 'plum' | 'cta' | 'secondary';
}) {
  const bg = tone === 'recessed' ? 'var(--jh-recessed)' : `var(--jh-${tone})`;
  const fg = tone === 'recessed' ? 'var(--jh-ink)' : 'var(--jh-card)';
  return (
    <span style={{
      display: 'inline-block', padding: '3px 11px', borderRadius: 999,
      background: bg, color: fg, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

export function McpLockup() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <span aria-hidden="true" style={{
        width: 44, height: 44, borderRadius: 10, background: 'var(--jh-ink)',
        flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg viewBox="0 0 24 24" width="28" height="28">
          <circle cx="12" cy="12" r="9" fill="none" stroke="var(--jh-canvas)" strokeWidth="1.6" />
          <polygon points="12,4.5 14.6,12 12,19.5 9.4,12" fill="var(--jh-cta)" />
          <polygon points="4.5,12 12,9.4 19.5,12 12,14.6" fill="var(--jh-canvas)" opacity="0.85" />
          <circle cx="12" cy="12" r="1.7" fill="var(--jh-ink)" />
        </svg>
      </span>
      <div>
        <div style={{
          fontFamily: 'var(--jh-font-display)', fontSize: 22, lineHeight: 1.1,
          color: 'var(--jh-ink)',
        }}>JobHunter07</div>
        <div style={{
          color: 'var(--jh-cta)', fontSize: 11.5, fontWeight: 800, letterSpacing: 1.2,
        }}>MCP.JOBHUNTER07.COM</div>
      </div>
    </div>
  );
}

const NAV = ['Home', 'My Keys', 'Connect', 'Tools', 'Guides', 'Activity'];

function Shell({ theme, active, children, phone = false }: {
  theme: JhTheme; active: string; children: ReactNode; phone?: boolean;
}) {
  return (
    <div style={{
      ...(themeToCssVars(theme) as CSSProperties),
      background: 'var(--jh-canvas)', color: 'var(--jh-ink)',
      fontFamily: 'var(--jh-font-body)', minHeight: phone ? undefined : '100vh',
      padding: phone ? 18 : '28px 22px 56px', boxSizing: 'border-box',
    }} data-mcp-screen={active}>
      <div style={{ maxWidth: phone ? 390 : 920, margin: '0 auto', display: 'grid', gap: 20 }}>
        <header style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: 14, flexWrap: 'wrap',
        }}>
          <McpLockup />
          <Pill tone="ochre">Mock data — design preview</Pill>
        </header>
        {!phone && (
          <nav aria-label="MCP sections" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {NAV.map((item) => (
              <span key={item} aria-current={item === active ? 'page' : undefined} style={{
                padding: '7px 16px', borderRadius: 999, fontWeight: 700, fontSize: 14,
                background: item === active ? 'var(--jh-sage)' : 'var(--jh-recessed)',
                color: item === active ? 'var(--jh-card)' : 'var(--jh-ink)',
                border: '1px solid var(--jh-border)',
              }}>{item}</span>
            ))}
          </nav>
        )}
        {children}
        <footer style={{ ...small, textAlign: 'center', paddingTop: 6 }}>
          Agentic job hunting to the fullest · Your key reaches only your
          account · Revoke any key, any time
        </footer>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home explainer                                                      */
/* ------------------------------------------------------------------ */

export function McpHome(props: McpThemeProps) {
  const theme = toTheme(props);
  return (
    <Shell theme={theme} active="Home">
      <section style={cardStyle}>
        <p style={eyebrow}>Your AI Agent, Hunting For You</p>
        <h1 style={h1}>Agentic Job Hunting To The Fullest</h1>
        <p style={lede}>
          MCP is how your own AI agent — Claude, ChatGPT, Gemini, or any
          agent you trust — works your JobHunter07 hunt for you. You create
          one key, connect your agent once, and it can read your Work
          Profile, run your Range math, check your hunts, design your
          theme, and file Support tickets. You stay in charge of every key.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" style={primaryBtn}>
            <Icon name="key" /> Create A Key
          </button>
          <button type="button" style={ghostBtn}>
            Connect Your Agent <Icon name="arrow" />
          </button>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
        {[
          ['29 Tools', 'Profile, Range, hunts, themes, settings and Support.', 'var(--jh-sage)'],
          ['Your Account Only', 'A key can never read or change another seeker.', 'var(--jh-ochre)'],
          ['Confirm Before Write', 'Imports and Support writes show a preview first.', 'var(--jh-plum)'],
          ['Revoke Any Time', 'One key, or every key at once. Instant.', 'var(--jh-secondary)'],
        ].map(([big, text, bar]) => (
          <div key={big} style={{ ...cardStyle, borderTop: `5px solid ${bar}` }}>
            <strong style={{ fontFamily: 'var(--jh-font-display)', fontSize: 22, fontWeight: 400 }}>
              {big}
            </strong>
            <p style={{ ...small, marginTop: 6 }}>{text}</p>
          </div>
        ))}
      </section>

      <section style={cardStyle}>
        <h2 style={h2}>How It Works — Three Steps</h2>
        <ol style={{ margin: 0, paddingLeft: 22, display: 'grid', gap: 12, fontSize: 16, lineHeight: 1.55 }}>
          <li><strong>Create a key.</strong> Name it for the agent that will
            use it and pick exactly what it may touch.</li>
          <li><strong>Connect your agent.</strong> Paste one small config into
            Claude, ChatGPT, Gemini, or any MCP agent. Two minutes, once.</li>
          <li><strong>Ask, and it hunts.</strong> “Import my resume.” “What is
            my Range?” “Make my theme sage and stone.” Your agent does the
            typing; you approve anything that writes.</li>
        </ol>
      </section>

      <section style={{ ...cardStyle, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--jh-sage)' }}><Icon name="shield" size={30} /></span>
        <div>
          <h2 style={h2}>Safe By Design</h2>
          <p style={small}>
            The full key is shown once, when you create it — after that we
            only ever show its last four characters. Every call your agent
            makes lands in your Activity Log, and Revoke All stops every
            agent instantly if anything ever looks wrong.
          </p>
        </div>
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* My Keys                                                             */
/* ------------------------------------------------------------------ */

interface MockKey {
  id: string; name: string; masked: string; scopes: string[];
  created: string; lastUsed: string; status: 'Active' | 'Revoked';
}

const MOCK_KEYS: MockKey[] = [
  {
    id: 'k1', name: 'Claude On My Laptop', masked: 'jh07_MOCK_••••4f2a',
    scopes: ['Profile Read', 'Profile Write', 'Range', 'Hunts Read', 'Themes', 'Support'],
    created: 'Dec 20, 2026', lastUsed: '12 minutes ago', status: 'Active',
  },
  {
    id: 'k2', name: 'ChatGPT On My Phone', masked: 'jh07_MOCK_••••91bc',
    scopes: ['Profile Read', 'Hunts Read'],
    created: 'Dec 21, 2026', lastUsed: 'Yesterday', status: 'Active',
  },
  {
    id: 'k3', name: 'Old Test Agent', masked: 'jh07_MOCK_••••77d0',
    scopes: ['Profile Read'],
    created: 'Dec 18, 2026', lastUsed: 'Dec 19, 2026', status: 'Revoked',
  },
];

function KeyCard({ k, onRevoke }: { k: MockKey; onRevoke: (k: MockKey) => void }) {
  return (
    <article style={{ ...cardStyle, display: 'grid', gap: 10, opacity: k.status === 'Revoked' ? 0.65 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <strong style={{ fontSize: 18 }}>{k.name}</strong>
        <Pill tone={k.status === 'Active' ? 'sage' : 'plum'}>{k.status}</Pill>
      </div>
      <code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 15 }}>{k.masked}</code>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {k.scopes.map((s) => <Pill key={s}>{s}</Pill>)}
      </div>
      <p style={small}>Created {k.created} · Last used {k.lastUsed} · Mock key</p>
      {k.status === 'Active' && (
        <div>
          <button type="button" aria-label={`Revoke ${k.name}`}
            onClick={() => onRevoke(k)} style={{
              ...ghostBtn, borderColor: 'var(--jh-cta)', color: 'var(--jh-cta)',
              padding: '9px 18px', fontSize: 14,
            }}>
            Revoke
          </button>
        </div>
      )}
    </article>
  );
}

export function MyKeys(props: McpThemeProps & { empty?: boolean }) {
  const theme = toTheme(props);
  const [keys, setKeys] = useState<MockKey[]>(props.empty ? [] : MOCK_KEYS);
  const [notice, setNotice] = useState('');
  const revoke = (k: MockKey) => {
    setKeys((prev) => prev.map((x) => (x.id === k.id ? { ...x, status: 'Revoked' } : x)));
    setNotice(`${k.name} revoked. That agent can no longer reach your account.`);
  };
  return (
    <Shell theme={theme} active="My Keys">
      <section style={cardStyle}>
        <p style={eyebrow}>My Keys</p>
        <h1 style={{ ...h1, fontSize: 30 }}>Keys Your Agents Use</h1>
        <p style={lede}>
          One key per agent, so you can revoke one without stopping the
          others. We only ever show the last four characters.
        </p>
        <button type="button" style={primaryBtn}>
          <Icon name="add" /> Create A Key
        </button>
      </section>
      {notice && (
        <p role="status" style={{
          ...cardStyle, borderLeft: '5px solid var(--jh-sage)', margin: 0, fontWeight: 600,
        }}>{notice}</p>
      )}
      {keys.length === 0 ? (
        <section style={{ ...cardStyle, textAlign: 'center' }}>
          <span style={{ color: 'var(--jh-sage)' }}><Icon name="key" size={36} /></span>
          <h2 style={h2}>No Keys Yet</h2>
          <p style={small}>
            Create your first key and your agent can start hunting in about
            two minutes.
          </p>
        </section>
      ) : (
        keys.map((k) => <KeyCard key={k.id} k={k} onRevoke={revoke} />)
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Create Key wizard — Name → Scopes → Copy Once                       */
/* ------------------------------------------------------------------ */

export type CreateKeyStep = 'name' | 'scopes' | 'copy';

const SCOPES: Array<[string, string]> = [
  ['Profile Read', 'See your Work Profile and availability.'],
  ['Profile Write', 'Update your profile, add skills, set availability.'],
  ['Range', 'Read and compute your pay floors.'],
  ['Hunts Read', 'See your hunts and inbox cards.'],
  ['Themes & Settings', 'Design, apply and export your theme.'],
  ['Support', 'File and follow your Support tickets.'],
];

export function CreateKeyWizard(props: McpThemeProps & { step?: CreateKeyStep }) {
  const theme = toTheme(props);
  const [step, setStep] = useState<CreateKeyStep>(props.step ?? 'name');
  const [name, setName] = useState('Claude On My Laptop');
  const [scopes, setScopes] = useState<string[]>(['Profile Read', 'Range', 'Hunts Read']);
  const [copied, setCopied] = useState(false);
  const stepNo = step === 'name' ? 1 : step === 'scopes' ? 2 : 3;
  const mockKey = 'jh07_MOCK_0000_not_a_real_key_4f2a';
  const toggle = (s: string) =>
    setScopes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const copy = async () => {
    try { await navigator.clipboard.writeText(mockKey); } catch { /* mock */ }
    setCopied(true);
  };
  return (
    <Shell theme={theme} active="My Keys">
      <section style={cardStyle}>
        <p style={eyebrow}>Create A Key</p>
        <div aria-hidden="true" style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          {[1, 2, 3].map((n) => (
            <span key={n} style={{
              height: 6, flex: 1, borderRadius: 999,
              background: n <= stepNo ? 'var(--jh-cta)' : 'var(--jh-recessed)',
              border: '1px solid var(--jh-border)',
            }} />
          ))}
        </div>

        {step === 'name' && (
          <>
            <h1 style={{ ...h1, fontSize: 30 }}>Step 1 of 3 — Name Your Key</h1>
            <p style={lede}>
              Name it for the agent that will use it. One key per agent means
              you can revoke one without stopping the rest.
            </p>
            <label style={{ display: 'grid', gap: 8, fontWeight: 700, marginBottom: 18 }}>
              Key name
              <input value={name} onChange={(e) => setName(e.target.value)}
                style={inputStyle} placeholder="Claude On My Laptop" />
            </label>
            <button type="button" style={primaryBtn} disabled={!name.trim()}
              onClick={() => setStep('scopes')}>
              Next <Icon name="arrow" />
            </button>
          </>
        )}

        {step === 'scopes' && (
          <>
            <h1 style={{ ...h1, fontSize: 30 }}>Step 2 of 3 — Choose Scopes</h1>
            <p style={lede}>
              Pick exactly what “{name || 'this key'}” may touch. You can
              always make another key with more later.
            </p>
            <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
              {SCOPES.map(([scope, desc]) => (
                <label key={scope} style={{
                  ...cardStyle, background: 'var(--jh-recessed)',
                  display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer',
                  padding: 'calc(14px * var(--jh-density))',
                }}>
                  <input type="checkbox" checked={scopes.includes(scope)}
                    onChange={() => toggle(scope)}
                    style={{ width: 20, height: 20, marginTop: 2, accentColor: 'var(--jh-cta)' }} />
                  <span>
                    <strong>{scope}</strong>
                    <span style={{ ...small, display: 'block' }}>{desc}</span>
                  </span>
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" style={ghostBtn} onClick={() => setStep('name')}>Back</button>
              <button type="button" style={primaryBtn} disabled={scopes.length === 0}
                onClick={() => setStep('copy')}>
                <Icon name="key" /> Create Key
              </button>
            </div>
          </>
        )}

        {step === 'copy' && (
          <>
            <h1 style={{ ...h1, fontSize: 30 }}>Step 3 of 3 — Copy It Once</h1>
            <p style={lede}>
              This is the only time the full key is shown. Copy it into your
              agent now — after this screen we only show the last four
              characters.
            </p>
            <p style={{ margin: '0 0 10px' }}>
              <Pill tone="ochre">Mock key — not a real key</Pill>
            </p>
            <pre style={codeStyle}>{mockKey}</pre>
            <p style={{ ...small, margin: '12px 0 18px' }}>
              “{name || 'My Key'}” · {scopes.join(', ') || 'No scopes'} ·
              Anyone holding this key can act as your agent, so treat it
              like a password.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" style={primaryBtn} onClick={copy}>
                <Icon name={copied ? 'check' : 'copy'} />
                {copied ? 'Copied' : 'Copy Key'}
              </button>
              <button type="button" style={ghostBtn}>
                Connect Your Agent <Icon name="arrow" />
              </button>
            </div>
          </>
        )}
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Connect Your Agent                                                  */
/* ------------------------------------------------------------------ */

export type AgentId = 'claude' | 'chatgpt' | 'gemini' | 'other';

const AGENTS: Record<AgentId, { label: string; heading: string; steps: string[]; config: string }> = {
  claude: {
    label: 'Claude',
    heading: 'Connect Claude',
    steps: [
      'Open Claude settings and find Connectors (or your MCP config file).',
      'Add a custom connector named JobHunter07 with the address below.',
      'Paste your key when Claude asks for the Authorization header.',
      'Ask Claude: “What hunts are on the ground for me?”',
    ],
    config: '{\n  "mcpServers": {\n    "jobhunter07": {\n      "url": "https://mcp.jobhunter07.com/mcp",\n      "headers": { "Authorization": "Bearer jh07_MOCK_••••" }\n    }\n  }\n}',
  },
  chatgpt: {
    label: 'ChatGPT',
    heading: 'Connect ChatGPT',
    steps: [
      'Open ChatGPT settings and find Connectors / MCP servers.',
      'Add a server named JobHunter07 with the address below.',
      'Paste your key as the bearer token when asked.',
      'Ask ChatGPT: “Read my Work Profile and tell me what is missing.”',
    ],
    config: 'Server name: JobHunter07\nURL: https://mcp.jobhunter07.com/mcp\nAuth: Bearer jh07_MOCK_••••',
  },
  gemini: {
    label: 'Gemini',
    heading: 'Connect Gemini',
    steps: [
      'Open Gemini settings and find Extensions / MCP tools.',
      'Add an MCP server named JobHunter07 with the address below.',
      'Paste your key as the bearer token when asked.',
      'Ask Gemini: “Compute my Range from these monthly numbers.”',
    ],
    config: '{\n  "name": "jobhunter07",\n  "url": "https://mcp.jobhunter07.com/mcp",\n  "auth": "Bearer jh07_MOCK_••••"\n}',
  },
  other: {
    label: 'Other',
    heading: 'Connect Any MCP Agent',
    steps: [
      'Any agent that speaks MCP over streamable HTTP works.',
      'Point it at the address below — no session, no cookies.',
      'Send your key as an Authorization: Bearer header on every call.',
      'List tools first; your agent will see all 29.',
    ],
    config: 'POST https://mcp.jobhunter07.com/mcp\nAuthorization: Bearer jh07_MOCK_••••\nContent-Type: application/json',
  },
};

export function ConnectYourAgent(props: McpThemeProps & { agent?: AgentId }) {
  const theme = toTheme(props);
  const [agent, setAgent] = useState<AgentId>(props.agent ?? 'claude');
  const [copied, setCopied] = useState(false);
  const a = AGENTS[agent];
  const copy = async () => {
    try { await navigator.clipboard.writeText(a.config); } catch { /* mock */ }
    setCopied(true);
  };
  return (
    <Shell theme={theme} active="Connect">
      <section style={cardStyle}>
        <p style={eyebrow}>Connect Your Agent</p>
        <h1 style={{ ...h1, fontSize: 30 }}>Two Minutes, Once</h1>
        <p style={lede}>
          Pick your agent. One address, one key, and it can hunt for you.
          The key below is a mock — yours comes from Create A Key.
        </p>
        <div role="tablist" aria-label="Choose your agent"
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {(Object.keys(AGENTS) as AgentId[]).map((id) => (
            <button key={id} type="button" role="tab" aria-selected={id === agent}
              onClick={() => { setAgent(id); setCopied(false); }}
              style={{
                padding: '10px 20px', borderRadius: 999, cursor: 'pointer',
                fontWeight: 700, fontSize: 15, fontFamily: 'var(--jh-font-body)',
                border: '2px solid var(--jh-sage)',
                background: id === agent ? 'var(--jh-sage)' : 'transparent',
                color: id === agent ? 'var(--jh-card)' : 'var(--jh-ink)',
              }}>
              {AGENTS[id].label}
            </button>
          ))}
        </div>
        <h2 style={h2}>{a.heading}</h2>
        <ol style={{ margin: '0 0 18px', paddingLeft: 22, display: 'grid', gap: 10, fontSize: 16, lineHeight: 1.55 }}>
          {a.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <pre style={codeStyle}>{a.config}</pre>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
          <button type="button" style={primaryBtn} onClick={copy}>
            <Icon name={copied ? 'check' : 'copy'} />
            {copied ? 'Copied' : 'Copy Config'}
          </button>
          <button type="button" style={ghostBtn}>Read The Guide</button>
        </div>
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Tool Directory — the live 29 tools, grouped                         */
/* ------------------------------------------------------------------ */

type ToolKind = 'Read' | 'Write' | 'Compute';
interface McpTool { name: string; desc: string; kind: ToolKind; confirm?: boolean }
interface ToolGroup { title: string; blurb: string; tone: 'sage' | 'plum' | 'ochre'; tools: McpTool[] }

export const MCP_TOOL_GROUPS: ToolGroup[] = [
  {
    title: 'Profile, Range & Imports',
    blurb: 'Your Work Profile, your pay floors, your hunts — and imports that draft first and write only when you confirm.',
    tone: 'sage',
    tools: [
      { name: 'get_work_profile', desc: 'Read your full Work Profile.', kind: 'Read' },
      { name: 'update_work_profile', desc: 'Merge a patch into your Work Profile.', kind: 'Write' },
      { name: 'add_skills', desc: 'Add skills; duplicates are skipped.', kind: 'Write' },
      { name: 'get_range', desc: 'Read your Range record and W2 floors.', kind: 'Read' },
      { name: 'update_range', desc: 'Store Range data and floors you confirmed.', kind: 'Write' },
      { name: 'compute_range', desc: 'Range math from monthly numbers; writes nothing.', kind: 'Compute' },
      { name: 'import_resume', desc: 'Draft a profile from resume text.', kind: 'Write', confirm: true },
      { name: 'import_linkedin', desc: 'Draft a profile from pasted LinkedIn text.', kind: 'Write', confirm: true },
      { name: 'import_from_source', desc: 'Draft from GitHub, Indeed, Stack Overflow and more.', kind: 'Write', confirm: true },
      { name: 'import_linkedin_archive', desc: 'Draft from a LinkedIn data export.', kind: 'Write', confirm: true },
      { name: 'list_hunts', desc: 'Your Hunts on the Ground, with fit scores.', kind: 'Read' },
      { name: 'list_inbox_cards', desc: 'Your Inbox Hunts board and card states.', kind: 'Read' },
      { name: 'get_availability', desc: 'Status, call windows and response time.', kind: 'Read' },
      { name: 'update_availability', desc: 'Update availability and check in.', kind: 'Write' },
    ],
  },
  {
    title: 'Themes & Settings',
    blurb: 'Not a designer? No problem — give it to your AI agent and make it yours. Now, what are you going to design?',
    tone: 'plum',
    tools: [
      { name: 'list_presets', desc: 'Balanced Stone, Sage Trailhead, Slate Dispatch, Dark and more.', kind: 'Read' },
      { name: 'get_my_theme', desc: 'Your applied theme and per-site overrides.', kind: 'Read' },
      { name: 'create_theme', desc: 'Save a theme your agent designed for you.', kind: 'Write' },
      { name: 'update_theme', desc: 'Replace one of your saved themes.', kind: 'Write' },
      { name: 'apply_theme', desc: 'Apply a saved theme or preset everywhere.', kind: 'Write' },
      { name: 'contrast_check', desc: 'Readability ratios with fix hints; saves nothing.', kind: 'Compute' },
      { name: 'export_theme', desc: 'Portable theme JSON to share or back up.', kind: 'Read' },
      { name: 'import_theme', desc: 'Bring an exported theme into your saved themes.', kind: 'Write' },
      { name: 'get_user_settings', desc: 'Theme, availability and settings in one read.', kind: 'Read' },
      { name: 'update_user_settings', desc: 'Pay tolerance and availability, preview first.', kind: 'Write', confirm: true },
    ],
  },
  {
    title: 'Support',
    blurb: 'Your agent can file and follow your own Support tickets. Privacy and Billing always go to a human.',
    tone: 'ochre',
    tools: [
      { name: 'submit_support_ticket', desc: 'File a ticket; preview and confirm first.', kind: 'Write', confirm: true },
      { name: 'list_my_support_tickets', desc: 'Your tickets, newest first. Only yours, ever.', kind: 'Read' },
      { name: 'get_support_ticket_status', desc: 'Status and timeline for one ticket.', kind: 'Read' },
      { name: 'reply_to_support_ticket', desc: 'Reply on your ticket; preview first.', kind: 'Write', confirm: true },
      { name: 'reopen_support_ticket', desc: 'Reopen a resolved ticket; preview first.', kind: 'Write', confirm: true },
    ],
  },
];

export function ToolDirectory(props: McpThemeProps) {
  const theme = toTheme(props);
  const [query, setQuery] = useState('');
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MCP_TOOL_GROUPS;
    return MCP_TOOL_GROUPS
      .map((g) => ({
        ...g,
        tools: g.tools.filter(
          (t) => t.name.includes(q) || t.desc.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.tools.length > 0);
  }, [query]);
  const shown = groups.reduce((n, g) => n + g.tools.length, 0);
  return (
    <Shell theme={theme} active="Tools">
      <section style={cardStyle}>
        <p style={eyebrow}>Tool Directory</p>
        <h1 style={{ ...h1, fontSize: 30 }}>Everything Your Agent Can Do</h1>
        <p style={lede}>
          29 tools, grouped the way you think about them. Reads never change
          anything; confirm-before-write tools show you a preview first.
        </p>
        <label style={{ display: 'grid', gap: 8, fontWeight: 700 }}>
          Search tools
          <input value={query} onChange={(e) => setQuery(e.target.value)}
            style={inputStyle} placeholder="Try “theme”, “range” or “ticket”" />
        </label>
        <p style={{ ...small, marginTop: 10 }} role="status">
          Showing {shown} of 29 tools
        </p>
      </section>
      {groups.map((g) => (
        <section key={g.title} style={cardStyle}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <h2 style={{ ...h2, margin: 0 }}>{g.title}</h2>
            <Pill tone={g.tone}>{g.tools.length} tools</Pill>
          </div>
          <p style={{ ...small, margin: '8px 0 16px' }}>{g.blurb}</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {g.tools.map((t) => (
              <article key={t.name} data-mcp-tool={t.name} style={{
                background: 'var(--jh-recessed)', border: '1px solid var(--jh-border)',
                borderRadius: 14, padding: 'calc(14px * var(--jh-density))',
                display: 'grid', gap: 6,
              }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontWeight: 700, fontSize: 15 }}>
                    {t.name}
                  </code>
                  <Pill tone={t.kind === 'Read' ? 'sage' : t.kind === 'Write' ? 'cta' : 'secondary'}>
                    {t.kind}
                  </Pill>
                  {t.confirm && <Pill tone="ochre">Confirm before write</Pill>}
                </div>
                <p style={small}>{t.desc}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
      {shown === 0 && (
        <section style={{ ...cardStyle, textAlign: 'center' }}>
          <h2 style={h2}>No Tools Match</h2>
          <p style={small}>Try a shorter search — “theme”, “range”, “ticket”.</p>
        </section>
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Guides                                                              */
/* ------------------------------------------------------------------ */

const GUIDES: Array<[string, string, string, string]> = [
  ['Connect Claude In 2 Minutes', 'Create a key, paste one config, ask your first question.', '2 min', 'Start Here'],
  ['Connect ChatGPT Or Gemini', 'The same key and address work in every MCP agent.', '3 min', 'Start Here'],
  ['Import Your Resume With Your Agent', 'Draft first, confirm, then write — your profile in one ask.', '5 min', 'Profile'],
  ['Know Your Range Before You Apply', 'Your agent runs the floor math from your real monthly numbers.', '4 min', 'Range'],
  ['Make It Yours: Themes By Agent', '“Sage and stone, please.” Your agent designs, checks contrast, applies.', '4 min', 'Themes'],
  ['Support Without Leaving Your Agent', 'File, follow and reply to tickets from the chat you already use.', '3 min', 'Support'],
  ['Safety, Scopes & Revoking', 'Least-privilege keys, the Activity Log, and Revoke All.', '4 min', 'Safety'],
  ['One Key Per Agent', 'Why separate keys keep one bad day from stopping every agent.', '2 min', 'Safety'],
];

export function McpGuides(props: McpThemeProps) {
  const theme = toTheme(props);
  return (
    <Shell theme={theme} active="Guides">
      <section style={cardStyle}>
        <p style={eyebrow}>Guides</p>
        <h1 style={{ ...h1, fontSize: 30 }}>Short Guides, Real Asks</h1>
        <p style={lede}>
          Every guide ends with the exact sentence to say to your agent.
          Start at the top; each one takes minutes.
        </p>
      </section>
      <section style={{
        display: 'grid', gap: 14,
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      }}>
        {GUIDES.map(([title, desc, mins, tag]) => (
          <article key={title} style={{ ...cardStyle, display: 'grid', gap: 8, alignContent: 'start' }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--jh-sage)' }}>
              <Icon name="book" />
              <Pill>{tag}</Pill>
              <span style={small}>{mins}</span>
            </div>
            <h2 style={{ ...h2, fontSize: 21, margin: 0 }}>{title}</h2>
            <p style={small}>{desc}</p>
            <span style={{ color: 'var(--jh-secondary)', fontWeight: 700 }}>
              Read The Guide <Icon name="arrow" size={16} />
            </span>
          </article>
        ))}
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Activity Log + Revoke All                                           */
/* ------------------------------------------------------------------ */

const ACTIVITY: Array<[string, string, string, string]> = [
  ['12 minutes ago', 'Claude On My Laptop', 'get_work_profile', 'Read your Work Profile'],
  ['12 minutes ago', 'Claude On My Laptop', 'list_hunts', 'Read 3 hunts on the ground'],
  ['1 hour ago', 'Claude On My Laptop', 'compute_range', 'Ran Range math; wrote nothing'],
  ['Yesterday', 'ChatGPT On My Phone', 'list_inbox_cards', 'Read your inbox board'],
  ['Yesterday', 'ChatGPT On My Phone', 'get_availability', 'Read your availability'],
  ['Dec 21, 2026', 'Claude On My Laptop', 'apply_theme', 'Applied Balanced Stone everywhere'],
  ['Dec 20, 2026', 'Claude On My Laptop', 'submit_support_ticket', 'Filed ticket after your confirm'],
];

export function ActivityLog(props: McpThemeProps) {
  const theme = toTheme(props);
  const [confirming, setConfirming] = useState(false);
  const [revokedAll, setRevokedAll] = useState(false);
  return (
    <Shell theme={theme} active="Activity">
      <section style={cardStyle}>
        <p style={eyebrow}>Activity Log</p>
        <h1 style={{ ...h1, fontSize: 30 }}>Every Call Your Agents Made</h1>
        <p style={lede}>
          Nothing happens in the dark. If anything here is not you, revoke
          first and ask questions after.
        </p>
        {revokedAll ? (
          <p role="status" style={{
            ...cardStyle, background: 'var(--jh-recessed)',
            borderLeft: '5px solid var(--jh-sage)', margin: 0, fontWeight: 600,
          }}>
            All keys revoked. Every agent is stopped. Create a fresh key
            when you are ready to connect again.
          </p>
        ) : confirming ? (
          <div style={{
            ...cardStyle, background: 'var(--jh-recessed)',
            borderLeft: '5px solid var(--jh-cta)', display: 'grid', gap: 12,
          }}>
            <strong style={{ fontSize: 18 }}>
              <Icon name="warning" /> Revoke every key?
            </strong>
            <p style={small}>
              Every agent stops instantly, including the ones you like. You
              can create fresh keys and reconnect in minutes.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" style={primaryBtn}
                onClick={() => { setRevokedAll(true); setConfirming(false); }}>
                Yes, Revoke All
              </button>
              <button type="button" style={ghostBtn} onClick={() => setConfirming(false)}>
                Keep My Keys
              </button>
            </div>
          </div>
        ) : (
          <button type="button" style={{
            ...ghostBtn, borderColor: 'var(--jh-cta)', color: 'var(--jh-cta)',
          }} onClick={() => setConfirming(true)}>
            <Icon name="warning" /> Revoke All Keys
          </button>
        )}
      </section>
      <section style={cardStyle}>
        <h2 style={h2}>Recent Activity <Pill>Mock data</Pill></h2>
        <div style={{ display: 'grid' }}>
          {ACTIVITY.map(([when, key, tool, what], i) => (
            <div key={`${tool}-${i}`} style={{
              display: 'grid', gap: 3, padding: '12px 0',
              borderTop: i === 0 ? 'none' : '1px solid var(--jh-border)',
            }}>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'baseline' }}>
                <code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontWeight: 700 }}>
                  {tool}
                </code>
                <span style={small}>{when} · {key}</span>
              </div>
              <p style={small}>{what}</p>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Phone                                                               */
/* ------------------------------------------------------------------ */

export function McpPhone(props: McpThemeProps & { screen?: 'home' | 'keys' }) {
  const theme = toTheme(props);
  const [screen, setScreen] = useState<'home' | 'keys' | 'tools' | 'guides'>(props.screen ?? 'home');
  const nav: Array<['home' | 'keys' | 'tools' | 'guides', string, string]> = [
    ['home', 'Home', 'home'],
    ['keys', 'Keys', 'key'],
    ['tools', 'Tools', 'terminal'],
    ['guides', 'Guides', 'book'],
  ];
  return (
    <div style={{
      ...(themeToCssVars(theme) as CSSProperties),
      background: 'var(--jh-recessed)', padding: 22, minHeight: '100vh',
      boxSizing: 'border-box', fontFamily: 'var(--jh-font-body)',
    }}>
      <div style={{
        maxWidth: 390, margin: '0 auto', background: 'var(--jh-canvas)',
        border: '1px solid var(--jh-border)', borderRadius: 36,
        overflow: 'hidden', boxShadow: '0 18px 44px rgba(0,0,0,.18)',
      }} data-mcp-phone={screen}>
        <Shell theme={theme} active={screen === 'keys' ? 'My Keys' : 'Home'} phone>
          {screen === 'home' && (
            <section style={cardStyle}>
              <p style={eyebrow}>Your AI Agent, Hunting For You</p>
              <h1 style={{ ...h1, fontSize: 29 }}>Agentic Job Hunting To The Fullest</h1>
              <p style={lede}>
                One key connects your agent to 29 tools: profile, Range,
                hunts, themes and Support.
              </p>
              <button type="button" style={{ ...primaryBtn, width: '100%', justifyContent: 'center' }}>
                <Icon name="key" /> Create A Key
              </button>
              <p style={{ ...small, marginTop: 12, textAlign: 'center' }}>
                Your account only · Revoke any time
              </p>
            </section>
          )}
          {screen === 'keys' && (
            <>
              <section style={cardStyle}>
                <p style={eyebrow}>My Keys</p>
                <h1 style={{ ...h1, fontSize: 27 }}>Keys Your Agents Use</h1>
                <button type="button" style={{ ...primaryBtn, width: '100%', justifyContent: 'center' }}>
                  <Icon name="add" /> Create A Key
                </button>
              </section>
              {MOCK_KEYS.filter((k) => k.status === 'Active').map((k) => (
                <KeyCard key={k.id} k={k} onRevoke={() => undefined} />
              ))}
            </>
          )}
          {screen === 'tools' && (
            <section style={cardStyle}>
              <p style={eyebrow}>Tool Directory</p>
              <h1 style={{ ...h1, fontSize: 27 }}>29 Tools</h1>
              <p style={lede}>
                Profile, Range &amp; Imports · Themes &amp; Settings · Support.
              </p>
              {MCP_TOOL_GROUPS.map((g) => (
                <p key={g.title} style={{ ...small, marginBottom: 8 }}>
                  <Pill tone={g.tone}>{g.tools.length} tools</Pill>{' '}
                  <strong style={{ color: 'var(--jh-ink)' }}>{g.title}</strong>
                </p>
              ))}
            </section>
          )}
          {screen === 'guides' && (
            <section style={cardStyle}>
              <p style={eyebrow}>Guides</p>
              <h1 style={{ ...h1, fontSize: 27 }}>Short Guides, Real Asks</h1>
              {GUIDES.slice(0, 4).map(([title, , mins]) => (
                <p key={title} style={{ ...small, marginBottom: 10 }}>
                  <strong style={{ color: 'var(--jh-ink)' }}>{title}</strong> · {mins}
                </p>
              ))}
            </section>
          )}
        </Shell>
        <nav aria-label="MCP phone" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid var(--jh-border)', background: 'var(--jh-card)',
        }}>
          {nav.map(([id, label, icon]) => (
            <button key={id} type="button" aria-current={screen === id ? 'page' : undefined}
              onClick={() => setScreen(id)}
              style={{
                display: 'grid', justifyItems: 'center', gap: 3, padding: '10px 4px 12px',
                background: 'transparent', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--jh-font-body)', fontSize: 12, fontWeight: 700,
                color: screen === id ? 'var(--jh-cta)' : 'var(--jh-muted)',
              }}>
              <Icon name={icon} size={22} />
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
