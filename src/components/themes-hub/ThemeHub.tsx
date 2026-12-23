import React, { useMemo, useState } from 'react';
import {
  JH_ACCENT_TOKEN_KEYS, JH_BASE_TOKEN_KEYS, JH_DENSITIES, JH_FONT_PAIRINGS,
  JH_PRESETS, JH_RADIUS_MAX, JH_RADIUS_MIN, JH_TOKEN_KEYS,
  contrastProblems, contrastRatio, themeToCssText, themeToCssVars, themeToJson,
  type JhDensity, type JhFontPairing, type JhTheme, type JhTokenKey,
} from '../../design/tokens/jh-theme';

/**
 * Themes hub building blocks (Brian, Dec 22 2026, plans#11): preset
 * gallery, Create Own Theme 3-step wizard, per-section live previews,
 * token export. One --jh-* token model shared with Support and every
 * site; components read CSS variables only.
 */

const PATHS: Record<string, string> = {
  palette: 'M12 3a9 9 0 1 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
};
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      aria-hidden="true" data-material-icon={name}>
      <path d={PATHS[name]} />
    </svg>
  );
}

const TOKEN_LABELS: Record<JhTokenKey, string> = {
  canvas: 'Page background', card: 'Card', recessed: 'Recessed panel',
  border: 'Border', ink: 'Main text', muted: 'Small text',
  cta: 'Main button', secondary: 'Secondary', sage: 'Sage',
  ochre: 'Ochre', plum: 'Plum',
};

function vars(theme: JhTheme): React.CSSProperties {
  return themeToCssVars(theme) as React.CSSProperties;
}

export function Swatches({ theme }: { theme: JhTheme }) {
  const t = theme.tokens;
  return (
    <span style={{ display: 'inline-flex', gap: 4 }} aria-label={`${theme.name} swatches`}>
      {[t.canvas, t.card, t.sage, t.cta, t.ink].map((hex, i) => (
        <i key={i} title={hex} style={{
          width: 22, height: 22, borderRadius: 6, background: hex,
          border: '1px solid rgba(0,0,0,.18)', display: 'inline-block',
        }} />
      ))}
    </span>
  );
}

/** Per-section live previews: Header / Card / Stats / Buttons. */
export function SectionPreviews({ theme }: { theme: JhTheme }) {
  const pad = 'calc(16px * var(--jh-density))';
  const card: React.CSSProperties = {
    background: 'var(--jh-card)', border: '1px solid var(--jh-border)',
    borderRadius: 'var(--jh-radius)', padding: pad, color: 'var(--jh-ink)',
  };
  const label: React.CSSProperties = {
    fontSize: 11, fontWeight: 800, letterSpacing: '.14em',
    textTransform: 'uppercase', color: 'var(--jh-muted)', margin: '0 0 8px',
  };
  return (
    <div style={{
      ...vars(theme), background: 'var(--jh-canvas)', color: 'var(--jh-ink)',
      fontFamily: 'var(--jh-font-body)', borderRadius: 'var(--jh-radius)',
      border: '1px solid var(--jh-border)', padding: pad,
      display: 'grid', gap: 16,
    }} data-jh-preview={theme.name}>
      <section aria-label="Header preview">
        <p style={label}>Header</p>
        <div style={{
          ...card, display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', background: 'var(--jh-sage)', color: 'var(--jh-card)',
        }}>
          <strong style={{ fontFamily: 'var(--jh-font-display)', fontSize: 20 }}>
            JobHunter07
          </strong>
          <span style={{ display: 'flex', gap: 14, fontWeight: 600 }}>
            <span>Hunt</span><span>Bounty</span><span>Blog</span><span>Support</span>
          </span>
        </div>
      </section>
      <section aria-label="Card preview">
        <p style={label}>Card</p>
        <div style={card}>
          <h3 style={{ fontFamily: 'var(--jh-font-display)', margin: '0 0 6px', fontSize: 24 }}>
            One Card. One Role. 48 Hours.
          </h3>
          <p style={{ color: 'var(--jh-muted)', margin: '0 0 12px' }}>
            Main text and small text on a card, exactly as a seeker reads it.
          </p>
          <span style={{
            background: 'var(--jh-recessed)', border: '1px solid var(--jh-border)',
            borderRadius: 999, padding: '3px 12px', fontSize: 12, fontWeight: 700,
          }}>Skills Needed</span>
        </div>
      </section>
      <section aria-label="Stats preview">
        <p style={label}>Stats &amp; Mix</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[['48h', 'Reply clock', 'var(--jh-sage)'],
            ['80+', 'Fit score card', 'var(--jh-ochre)'],
            ['$0', 'Seeker cost', 'var(--jh-plum)']].map(([big, small, bar]) => (
            <div key={small} style={{ ...card, borderTop: `5px solid ${bar}` }}>
              <strong style={{ fontFamily: 'var(--jh-font-display)', fontSize: 30 }}>{big}</strong>
              <div style={{ color: 'var(--jh-muted)', fontSize: 13 }}>{small}</div>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="Buttons preview">
        <p style={label}>Buttons</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" style={{
            background: 'var(--jh-cta)', color: '#fff', border: '2px solid var(--jh-cta)',
            borderRadius: 999, padding: '10px 22px', fontWeight: 700, cursor: 'pointer',
          }}>Start Your Hunt</button>
          <button type="button" style={{
            background: 'transparent', color: 'var(--jh-secondary)',
            border: '2px solid var(--jh-secondary)', borderRadius: 999,
            padding: '10px 22px', fontWeight: 700, cursor: 'pointer',
          }}>See How It Works</button>
        </div>
      </section>
    </div>
  );
}

/** Preset gallery with swatch dropdown behaviour (select = apply). */
export function PresetGallery({ initial = 'sage-trailhead' }: { initial?: string }) {
  const [selected, setSelected] = useState(initial);
  const theme = JH_PRESETS[selected] ?? JH_PRESETS['sage-trailhead'];
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 860 }}>
      <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>
        Theme
        <select value={selected} onChange={(e) => setSelected(e.target.value)}
          aria-label="Preset theme" style={{ padding: '10px 12px', borderRadius: 10, fontSize: 16 }}>
          {Object.entries(JH_PRESETS).map(([id, preset]) => (
            <option key={id} value={id}>{preset.name}</option>
          ))}
        </select>
      </label>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {Object.entries(JH_PRESETS).map(([id, preset]) => (
          <button key={id} type="button" onClick={() => setSelected(id)}
            aria-pressed={id === selected} style={{
              display: 'grid', gap: 8, padding: 14, cursor: 'pointer',
              borderRadius: 14, background: 'var(--jh-card, #fff)',
              border: id === selected ? '3px solid #C75109' : '1px solid #ccc',
              fontWeight: 700, textAlign: 'left',
            }}>
            <Swatches theme={preset} />
            {preset.name}
            {preset.description && (
              <span style={{ fontWeight: 400, fontSize: 13 }}>{preset.description}</span>
            )}
            {preset.motif === 'snow' && (
              <span aria-hidden="true" data-jh-motif="snow" style={{
                display: 'block', height: 14,
                backgroundImage:
                  'radial-gradient(circle, #2E6B45 1.6px, transparent 1.7px), ' +
                  'radial-gradient(circle, #8A5A00 1.3px, transparent 1.4px)',
                backgroundSize: '26px 14px, 38px 14px',
                backgroundPosition: '0 0, 13px 7px', opacity: 0.55,
              }} />
            )}
            {id === selected && <span><Icon name="check" size={16} /> Applied</span>}
          </button>
        ))}
      </div>
      <SectionPreviews theme={theme} />
    </div>
  );
}

function ColorField({ tokenKey, value, onChange }: {
  tokenKey: JhTokenKey; value: string; onChange: (hex: string) => void;
}) {
  return (
    <label style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
      border: '1px solid var(--jh-border)', borderRadius: 12,
      background: 'var(--jh-card)', color: 'var(--jh-ink)',
    }}>
      <input type="color" value={value} aria-label={`${TOKEN_LABELS[tokenKey]} color`}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        style={{ width: 48, height: 40, border: 'none', background: 'none', cursor: 'pointer' }} />
      <span style={{ flex: 1 }}>
        <strong>{TOKEN_LABELS[tokenKey]}</strong>
        <span style={{ display: 'block', color: 'var(--jh-muted)', fontSize: 13 }}>
          --jh-{tokenKey}
        </span>
      </span>
      <code>{value}</code>
    </label>
  );
}

/**
 * Create Own Theme: exactly 3 steps, live preview on every step,
 * contrast guardrail blocks Save (plans#11).
 */
export function ThemeMaker({ startFrom = 'sage-trailhead' }: { startFrom?: string }) {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState<JhTheme>(() => ({
    ...JH_PRESETS[startFrom] ?? JH_PRESETS['sage-trailhead'],
    name: 'My Theme',
    tokens: { ...(JH_PRESETS[startFrom] ?? JH_PRESETS['sage-trailhead']).tokens },
  }));
  const [saved, setSaved] = useState(false);
  const problems = useMemo(() => contrastProblems(theme), [theme]);
  const setToken = (key: JhTokenKey, hex: string) =>
    setTheme((t) => ({ ...t, tokens: { ...t.tokens, [key]: hex } }));
  const inkRatio = contrastRatio(theme.tokens.ink, theme.tokens.card);

  const stepTitle = ['Step 1 of 3 — Base Colors',
    'Step 2 of 3 — Accents, Radius, Density, Font',
    'Step 3 of 3 — Name & Save'][step - 1];

  return (
    <div style={{ ...vars(theme), display: 'grid', gap: 16, maxWidth: 860,
      fontFamily: 'var(--jh-font-body)', color: 'var(--jh-ink)' }}>
      <h2 style={{ fontFamily: 'var(--jh-font-display)', margin: 0 }}>
        <Icon name="palette" /> Create Your Own Theme
      </h2>
      <p style={{ margin: 0, color: 'var(--jh-muted)' }}>
        Not a designer? No problem — give it to your AI agent and make it
        yours. Themes are MCP-controllable: your agent can design and apply
        one for you. Now, what are you going to design?
      </p>
      <p style={{ margin: 0, fontWeight: 800 }} aria-live="polite">{stepTitle}</p>

      {step === 1 && (
        <div style={{ display: 'grid', gap: 10 }}>
          {JH_BASE_TOKEN_KEYS.map((key) => (
            <ColorField key={key} tokenKey={key} value={theme.tokens[key]}
              onChange={(hex) => setToken(key, hex)} />
          ))}
        </div>
      )}
      {step === 2 && (
        <div style={{ display: 'grid', gap: 10 }}>
          {JH_ACCENT_TOKEN_KEYS.map((key) => (
            <ColorField key={key} tokenKey={key} value={theme.tokens[key]}
              onChange={(hex) => setToken(key, hex)} />
          ))}
          <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>
            Corner radius: {theme.radius}px
            <input type="range" min={JH_RADIUS_MIN} max={JH_RADIUS_MAX}
              value={theme.radius} aria-label="Corner radius"
              onChange={(e) => setTheme((t) => ({ ...t, radius: Number(e.target.value) }))} />
          </label>
          <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>
            Density
            <select value={theme.density} aria-label="Density"
              onChange={(e) => setTheme((t) => ({ ...t, density: e.target.value as JhDensity }))}
              style={{ padding: '10px 12px', borderRadius: 10, fontSize: 16 }}>
              {JH_DENSITIES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>
            Font pairing
            <select value={theme.font} aria-label="Font pairing"
              onChange={(e) => setTheme((t) => ({ ...t, font: e.target.value as JhFontPairing }))}
              style={{ padding: '10px 12px', borderRadius: 10, fontSize: 16 }}>
              {JH_FONT_PAIRINGS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
        </div>
      )}
      {step === 3 && (
        <div style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>
            Theme name
            <input value={theme.name} aria-label="Theme name"
              onChange={(e) => setTheme((t) => ({ ...t, name: e.target.value }))}
              style={{ padding: '10px 12px', borderRadius: 10, fontSize: 16 }} />
          </label>
          <p style={{ margin: 0 }}>
            Main text contrast: <strong>{inkRatio.toFixed(2)}:1</strong> (needs 4.5:1)
          </p>
          {problems.length > 0 ? (
            <div role="alert" style={{
              border: '2px solid var(--jh-cta)', borderRadius: 12, padding: 14,
              background: 'var(--jh-recessed)',
            }}>
              <strong><Icon name="warning" size={18} /> This text would be hard to read.</strong>
              <ul style={{ margin: '8px 0 0' }}>
                {problems.map((p) => <li key={p.pair}>{p.message}</li>)}
              </ul>
              <p style={{ margin: '8px 0 0' }}>Save stays blocked until this is fixed.</p>
            </div>
          ) : (
            <p style={{ margin: 0 }}><Icon name="check" size={18} /> Every text pair is readable.</p>
          )}
          {saved && <p role="status" style={{ margin: 0, fontWeight: 800 }}>
            Saved “{theme.name}” — it now applies on every site.</p>}
        </div>
      )}

      <SectionPreviews theme={theme} />

      <div style={{ display: 'flex', gap: 12 }}>
        {step > 1 && (
          <button type="button" onClick={() => setStep(step - 1)} style={{
            padding: '12px 22px', borderRadius: 999, fontWeight: 700, cursor: 'pointer',
            background: 'transparent', color: 'var(--jh-ink)',
            border: '2px solid var(--jh-border)',
          }}>Back</button>
        )}
        {step < 3 ? (
          <button type="button" onClick={() => setStep(step + 1)} style={{
            padding: '12px 26px', borderRadius: 999, fontWeight: 700, cursor: 'pointer',
            background: 'var(--jh-cta)', color: '#fff', border: '2px solid var(--jh-cta)',
          }}>Next</button>
        ) : (
          <button type="button" disabled={problems.length > 0 || !theme.name.trim()}
            onClick={() => setSaved(true)} style={{
              padding: '12px 26px', borderRadius: 999, fontWeight: 700,
              cursor: problems.length ? 'not-allowed' : 'pointer',
              background: 'var(--jh-cta)', color: '#fff',
              border: '2px solid var(--jh-cta)', opacity: problems.length ? 0.45 : 1,
            }}>Save Theme</button>
        )}
      </div>
    </div>
  );
}

/** Token export: CSS variables + the hub JSON record, copy-ready. */
export function TokenExport({ theme }: { theme: JhTheme }) {
  const [copied, setCopied] = useState('');
  const copy = (label: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(label);
  };
  const pre: React.CSSProperties = {
    background: '#172029', color: '#EBF1F5', borderRadius: 14, padding: 16,
    overflowX: 'auto', fontSize: 13, lineHeight: 1.55, margin: 0,
  };
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 860 }}>
      <h2 style={{ margin: 0 }}><Icon name="download" /> Export “{theme.name}”</h2>
      <p style={{ margin: 0 }}>
        Every color token ({JH_TOKEN_KEYS.map((k) => `--jh-${k}`).join(', ')})
        plus radius, density, and font — the same record the themes hub stores.
      </p>
      <div>
        <button type="button" onClick={() => copy('css', themeToCssText(theme))}
          style={{ marginBottom: 8, padding: '8px 18px', borderRadius: 999, fontWeight: 700, cursor: 'pointer' }}>
          Copy CSS Variables{copied === 'css' ? ' — Copied' : ''}
        </button>
        <pre style={pre} data-jh-export="css">{themeToCssText(theme)}</pre>
      </div>
      <div>
        <button type="button" onClick={() => copy('json', themeToJson(theme))}
          style={{ marginBottom: 8, padding: '8px 18px', borderRadius: 999, fontWeight: 700, cursor: 'pointer' }}>
          Copy Theme JSON{copied === 'json' ? ' — Copied' : ''}
        </button>
        <pre style={pre} data-jh-export="json">{themeToJson(theme)}</pre>
      </div>
    </div>
  );
}
