import React, { useState } from 'react';
import {
  blogThemePacks, packContrastPairs, type ThemePack,
} from '../../design/tokens/theme-packs';
import { HomePage, PostPageV2 } from '../blog-v2/pages';
import './themes.css';

/* Material Design icons (inline SVG paths, 24px grid). */
const PATHS: Record<string, string> = {
  palette: 'M12 3a9 9 0 1 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  science: 'M19.8 18.4L14 10.67V4h1V2H9v2h1v6.67L4.2 18.4C3.72 19.04 4.17 20 5 20h14c.83 0 1.28-.96.8-1.6zM12 12l3.5 5h-7L12 12z',
  play: 'M8 5v14l11-7z',
  stop: 'M6 6h12v12H6z',
  warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  block: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  inventory: 'M20 2H4c-1 0-2 .9-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1.1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4h16v3z',
  trophy: 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z',
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
  folder: 'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
  text: 'M5 4v3h5.5v12h3V7H19V4H5z',
  space: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h7v2H7v-2z',
  motion: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 0 1 7-7v2l5-3.5L13 0v3z',
  devices: 'M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-4v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z',
};
function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-material-icon={name}>
      <path d={PATHS[name]} />
    </svg>
  );
}

const packById = (id: string): ThemePack =>
  blogThemePacks.find((p) => p.id === id) ?? blogThemePacks[0];

function Swatches({ pack }: { pack: ThemePack }) {
  const c = pack.colors;
  return (
    <span className="adm-swatches" aria-label={`${pack.name} preview swatches`}>
      {[c.primary, c.accentFill, c.page, c.card, c.ink].map((hex) => (
        <i key={hex} style={{ background: hex }} title={hex} />
      ))}
    </span>
  );
}

/* ================= Blog pages in a pack (token swap proof) ================= */

function packVars(pack: ThemePack): React.CSSProperties {
  const c = pack.colors;
  const t = pack.typography;
  return {
    '--tp-page': c.page, '--tp-primary': c.primary, '--tp-primary-dark': c.primaryDark,
    '--tp-ink': c.ink, '--tp-card': c.card, '--tp-pale': c.pale, '--tp-border': c.border,
    '--tp-accent': c.accent, '--tp-accent-fill': c.accentFill, '--tp-on-accent': c.onAccent,
    '--tp-on-primary': c.onPrimary, '--tp-title': c.title, '--tp-meta': c.meta,
    '--tp-lines': c.lines, '--tp-gold': c.gold,
    '--tp-header-bg': c.headerBg, '--tp-header-text': c.headerText, '--tp-subline': c.subline,
    '--tp-logo-tile': c.logoTile, '--tp-footer-bg': c.footerBg, '--tp-footer-text': c.footerText,
    '--tp-footer-heading': c.footerHeading,
    '--tp-heading-font': t.headingFamily, '--tp-body-font': t.bodyFamily,
    '--tp-hero-size': t.heroSize, '--tp-title-size': t.titleSize, '--tp-body-size': t.bodySize,
    '--tp-meta-size': t.metaSize, '--tp-heading-weight': t.headingWeight,
    '--tp-heading-lh': t.headingLineHeight, '--tp-body-lh': t.bodyLineHeight,
    '--tp-letter-spacing': t.letterSpacing,
    '--tp-radius-card': pack.radii.card, '--tp-radius-pill': pack.radii.pill,
    '--tp-radius-panel': pack.radii.panel, '--tp-radius-input': pack.radii.input,
    '--tp-shadow-card': pack.shadows.card === 'None — border only' ? 'none' : pack.shadows.card,
    '--tp-border-w': pack.borders.width, '--tp-card-pad': pack.spacing.cardPadding,
    '--tp-motion': pack.id === 'high-contrast-trail' ? '0ms' : '160ms',
  } as React.CSSProperties;
}

/** Same Home/Post components and content — only the pack tokens change. */
export function BlogInPack({ packId, page = 'home' }: { packId: string; page?: 'home' | 'post' }) {
  const pack = packById(packId);
  return (
    <div className="tp" style={packVars(pack)} data-theme-pack={pack.id}>
      <div className="tp-banner">
        <span className="adm-icon"><Icon name="palette" /></span>
        <b>Theme Pack: {pack.name}</b>
        <span>v{pack.version}</span>
        <code>{pack.path}</code>
        <code>?theme={pack.id}</code>
        <span className="tp-swatches" aria-hidden="true">
          {[pack.colors.primary, pack.colors.accentFill, pack.colors.page, pack.colors.card].map((hex) => (
            <i key={hex} style={{ background: hex }} />
          ))}
        </span>
      </div>
      {page === 'home' ? <HomePage /> : <PostPageV2 />}
    </div>
  );
}

/* ================= Admin > Themes ================= */

interface SiteRow {
  name: string; url: string; status: 'enabled' | 'soon' | 'disabled';
  chip: string; packs: string[]; current: string; note?: string;
}
const SITES: SiteRow[] = [
  { name: 'Blog', url: 'blog.jobhunter07.com', status: 'enabled', chip: 'Enabled First', packs: blogThemePacks.map((p) => p.id), current: 'sage-editorial' },
  { name: 'Hunt', url: 'hunt.jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['sage-editorial', 'dark-slate', 'high-contrast-trail'], current: 'sage-editorial' },
  { name: 'Bounty', url: 'bounty.jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['sage-editorial', 'dark-slate', 'high-contrast-trail'], current: 'sage-editorial' },
  { name: 'Root', url: 'jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['sage-editorial', 'navy-lime'], current: 'sage-editorial' },
  { name: 'Admin', url: 'admin.jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['dark-slate', 'high-contrast-trail'], current: 'dark-slate' },
  { name: 'Design', url: 'design.jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['sage-editorial', 'dark-slate'], current: 'sage-editorial' },
  { name: 'Data', url: 'data.jobhunter07.com', status: 'soon', chip: 'Phase 2', packs: ['dark-slate', 'high-contrast-trail'], current: 'dark-slate' },
  {
    name: 'Feedback', url: 'feedback.jobhunter07.com', status: 'disabled', chip: 'Disabled',
    packs: [], current: '',
    note: 'Fider cannot inject scripts or theme packs — Feedback stays as-is. No pack, no A/B test.',
  },
  {
    name: 'App', url: 'app.jobhunter07.com', status: 'disabled', chip: 'Do Not Touch',
    packs: [], current: '',
    note: 'app.jobhunter07.com is DO NOT TOUCH. Disabled here on purpose — no pack selection, ever, without Brian’s separate word.',
  },
];

function SiteRows() {
  const [themes, setThemes] = useState<Record<string, string>>(
    Object.fromEntries(SITES.map((s) => [s.name, s.current])),
  );
  const [modes, setModes] = useState<Record<string, 'apply' | 'ab'>>({ Blog: 'ab' });
  return (
    <div className="adm-sites">
      {SITES.map((site) => {
        const pack = site.packs.length ? packById(themes[site.name]) : null;
        const mode = modes[site.name] ?? 'apply';
        const off = site.status !== 'enabled';
        return (
          <div key={site.name} className={`adm-site${site.status === 'enabled' ? ' is-live' : ''}${site.status === 'disabled' ? ' is-disabled' : ''}`}>
            <div>
              <div className="adm-site-name">
                {site.name}
                <span className={`adm-chip ${site.status === 'enabled' ? 'adm-chip-on' : site.status === 'soon' ? 'adm-chip-soon' : 'adm-chip-off'}`}>
                  {site.chip}
                </span>
              </div>
              <div className="adm-site-url">{site.url}</div>
            </div>
            <label className="adm-field">
              Current Theme Pack
              <select
                value={themes[site.name]}
                disabled={off}
                onChange={(e) => setThemes({ ...themes, [site.name]: e.target.value })}
                aria-label={`${site.name} current theme pack`}
              >
                {site.packs.length === 0 && <option value="">No Pack Available</option>}
                {site.packs.map((id) => (
                  <option key={id} value={id}>{packById(id).name} · v{packById(id).version}</option>
                ))}
              </select>
            </label>
            {pack ? <Swatches pack={pack} /> : <span className="adm-icon adm-icon-fire"><Icon name="block" /></span>}
            <div className="adm-segmented" role="group" aria-label={`${site.name} mode`}>
              <button type="button" disabled={off} aria-pressed={mode === 'apply'}
                onClick={() => setModes({ ...modes, [site.name]: 'apply' })}>Apply</button>
              <button type="button" disabled={off} aria-pressed={mode === 'ab'}
                onClick={() => setModes({ ...modes, [site.name]: 'ab' })}>A/B Test</button>
            </div>
            {site.note && (
              <p className="adm-note"><span className="adm-icon adm-icon-fire"><Icon name="warning" size={19} /></span>{site.note}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function BlogExperiment() {
  const [variantA, setVariantA] = useState('sage-editorial');
  const [variantB, setVariantB] = useState('navy-lime');
  const [weightA, setWeightA] = useState(50);
  const [running, setRunning] = useState(true);
  const weightB = 100 - weightA;
  const variant = (
    label: string, value: string, setValue: (v: string) => void,
    weight: number, setWeight: (w: number) => void,
  ) => (
    <div className="adm-variant">
      <div className="adm-variant-head">
        <span className="adm-icon"><Icon name="science" /></span>
        <b>{label}</b>
        <span style={{ marginLeft: 'auto' }}><Swatches pack={packById(value)} /></span>
      </div>
      <label className="adm-field">
        Theme Pack
        <select value={value} onChange={(e) => setValue(e.target.value)} aria-label={`${label} theme pack`}>
          {blogThemePacks.map((p) => <option key={p.id} value={p.id}>{p.name} · v{p.version}</option>)}
        </select>
      </label>
      <div className="adm-weight">
        <input type="range" min={0} max={100} step={5} value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
          aria-label={`${label} split weight percent`} />
        <label className="adm-field">
          Split %
          <input type="number" min={0} max={100} value={weight}
            onChange={(e) => setWeight(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
            aria-label={`${label} split percent number`} />
        </label>
      </div>
      <div className="adm-code">blog.jobhunter07.com/?theme={value}</div>
    </div>
  );
  return (
    <section className="adm-panel" aria-label="Blog A/B experiment">
      <h2><span className="adm-icon"><Icon name="science" /></span>Blog Experiment — Expanded</h2>
      <p className="adm-sub">
        One clear action: pick two packs, set the split, start. Visitors keep their variant.
        The <code>?theme=</code> URL override always wins, so Brian can preview any pack on the live Blog without touching the experiment.
      </p>
      <div className="adm-grid2" style={{ marginBottom: 16 }}>
        <label className="adm-field">
          Experiment Name
          <input type="text" defaultValue="Blog Theme: Sage Editorial vs Navy Lime" aria-label="Experiment name" />
        </label>
        <label className="adm-field">
          Experiment ID
          <input type="text" defaultValue="blog-theme-2026-12-22" aria-label="Experiment ID" />
        </label>
      </div>
      <div className="adm-grid2">
        {variant('Variant A — Control', variantA, setVariantA, weightA, setWeightA)}
        {variant('Variant B — Challenger', variantB, setVariantB, weightB, (w) => setWeightA(100 - w))}
      </div>
      <p className="adm-total">
        Split Total: {weightA}% + {weightB}% = {weightA + weightB}%
        <span className="ok"><Icon name="check" size={20} /> Always Sums To 100</span>
      </p>
      <div className="adm-actions">
        {running ? (
          <button type="button" className="adm-btn adm-btn-fire" onClick={() => setRunning(false)}>
            <Icon name="stop" size={20} /> Stop Experiment
          </button>
        ) : (
          <button type="button" className="adm-btn adm-btn-go" onClick={() => setRunning(true)}>
            <Icon name="play" size={20} /> Start Experiment
          </button>
        )}
        <button type="button" className="adm-btn" disabled={running}>
          <Icon name="check" size={20} /> Apply Winner To 100%
        </button>
        <span className="adm-status" role="status">
          {running ? 'Running since Dec 22, 2026 — mock data below.' : 'Stopped. Blog serves the applied pack to everyone.'}
        </span>
      </div>
    </section>
  );
}

const RESULTS: Array<{ metric: string; a: string; b: string; aBar: number; bBar: number; winner?: 'A' | 'B' }> = [
  { metric: 'Visitors', a: '31', b: '29', aBar: 100, bBar: 94 },
  { metric: 'CTA Click Rate', a: '6.5% (2)', b: '10.3% (3)', aBar: 63, bBar: 100, winner: 'B' },
  { metric: 'Start Hunting Clicks', a: '2', b: '3', aBar: 67, bBar: 100, winner: 'B' },
  { metric: 'Scroll Depth (Median)', a: '58%', b: '64%', aBar: 91, bBar: 100, winner: 'B' },
  { metric: 'Bounce Rate', a: '71%', b: '66%', aBar: 100, bBar: 93, winner: 'B' },
];

export function ResultsScorecard() {
  return (
    <section className="adm-panel" aria-label="Experiment results scorecard">
      <h2><span className="adm-icon"><Icon name="chart" /></span>Results Scorecard — Mock Data</h2>
      <p className="adm-sub">Sage Editorial (A) vs Navy Lime (B), 50 / 50 split. Numbers below are illustrative mock data, not live results.</p>
      <div className="adm-warn" role="note">
        <span className="adm-icon"><Icon name="warning" /></span>
        <span>
          <b>Honest sample-size warning:</b> the Blog gets about <b>9 users a day</b>. At that traffic,
          a 50/50 test needs roughly <b>6–12 months</b> to detect even a big CTA difference with confidence.
          The “winner” badge below is direction only — it is <b>not statistically significant</b> and must
          never auto-apply. Read it as a smoke signal, keep the test running, or decide on feel.
        </span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="adm-table">
          <thead>
            <tr><th>Metric</th><th className="num">A · Sage Editorial</th><th aria-hidden="true" /><th className="num">B · Navy Lime</th><th aria-hidden="true" /><th>Leader</th></tr>
          </thead>
          <tbody>
            {RESULTS.map((r) => (
              <tr key={r.metric}>
                <td><b>{r.metric}</b></td>
                <td className="num">{r.a}</td>
                <td><div className="adm-bar"><i style={{ width: `${r.aBar}%` }} /></div></td>
                <td className="num">{r.b}</td>
                <td><div className="adm-bar"><i className="fire" style={{ width: `${r.bBar}%` }} /></div></td>
                <td>
                  {r.winner
                    ? <span className="adm-winner"><Icon name="trophy" size={16} /> B Leading — Not Significant</span>
                    : <span className="adm-status">Even Split</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="adm-status" style={{ marginTop: 14 }}>
        Confidence so far: <b>under 60%</b> — a coin flip. Sample: 60 visitors over about 7 days at ~9 users/day.
      </p>
    </section>
  );
}

/* ================= Pack manifest / inventory ================= */

function aaBadge(ratio: number) {
  if (ratio >= 4.5) return <span className="adm-aa adm-aa-pass">{ratio.toFixed(2)}:1 · AA ✓</span>;
  if (ratio >= 3) return <span className="adm-aa adm-aa-large">{ratio.toFixed(2)}:1 · Large Only</span>;
  return <span className="adm-aa" style={{ color: '#fca5a5' }}>{ratio.toFixed(2)}:1 · Fails</span>;
}

export function PackInventory({ initialPackId = 'sage-editorial' }: { initialPackId?: string }) {
  const [packId, setPackId] = useState(initialPackId);
  const pack = packById(packId);
  const c = pack.colors;
  const t = pack.typography;
  const colorRows: Array<[string, string]> = [
    ['Page', c.page], ['Primary', c.primary], ['Primary Dark', c.primaryDark], ['Ink', c.ink],
    ['Card', c.card], ['Pale Band', c.pale], ['Border', c.border], ['Accent Text', c.accent],
    ['Accent Fill', c.accentFill], ['Text On Accent', c.onAccent], ['Text On Primary', c.onPrimary],
    ['Title', c.title], ['Meta', c.meta], ['Lines', c.lines],
    ['Header Background', c.headerBg], ['Header Text', c.headerText],
    ['Footer Background', c.footerBg], ['Footer Text', c.footerText], ['Gold / Compass', c.gold],
  ];
  const inv = (icon: string, title: string, rows: Array<[string, string]>) => (
    <div className="adm-inv-card">
      <h3><span className="adm-icon"><Icon name={icon} size={20} /></span>{title}</h3>
      <ul>{rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
    </div>
  );
  return (
    <section className="adm-panel" aria-label="Theme pack manifest and inventory">
      <h2><span className="adm-icon"><Icon name="inventory" /></span>Theme Pack Contents — Click A Pack</h2>
      <p className="adm-sub">
        Every formatting item lives inside the pack, in the site’s own repo. Admin only reads this
        manifest to show the picker — Admin holds no formatting of its own.
      </p>
      <div className="adm-pack-tabs" role="group" aria-label="Choose a theme pack to inspect">
        {blogThemePacks.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === packId} onClick={() => setPackId(p.id)}>
            <Swatches pack={p} /> {p.name}
          </button>
        ))}
      </div>
      <div className="adm-manifest">
        <div><span>Pack Name</span><b>{pack.name}</b></div>
        <div><span>Version</span><b>v{pack.version}</b></div>
        <div><span>Site</span><b>{pack.site}</b></div>
        <div><span>Lives In</span><b>{pack.path}</b></div>
        <div><span>Preview Swatches</span><Swatches pack={pack} /></div>
        <div><span>URL Override</span><b>?theme={pack.id}</b></div>
      </div>
      <p className="adm-sub">{pack.description}</p>
      <div className="adm-inventory">
        <div className="adm-inv-card">
          <h3><span className="adm-icon"><Icon name="folder" size={20} /></span>Pack Files</h3>
          <div className="adm-files">
            src/themes/{pack.id}/<br />
            {pack.files.map((f) => <span key={f}>&nbsp;&nbsp;{f}<br /></span>)}
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.55, color: '#cbd5e1' }}>
            Adding a theme = drop in a new pack folder like this one. Zero component edits.
          </p>
        </div>
        <div className="adm-inv-card">
          <h3><span className="adm-icon"><Icon name="palette" size={20} /></span>Colors</h3>
          <ul>
            {colorRows.map(([k, v]) => (
              <li key={k}><span>{k}</span><b><i className="adm-color-dot" style={{ background: v }} />{v}</b></li>
            ))}
          </ul>
        </div>
        {inv('text', 'Typography', [
          ['Heading Family', t.headingFamily], ['Body Family', t.bodyFamily],
          ['Hero Size', t.heroSize], ['Post Title Size', t.titleSize],
          ['Body Size', t.bodySize], ['Meta Size', t.metaSize],
          ['Heading Weight', String(t.headingWeight)], ['Body Weight', String(t.bodyWeight)],
          ['Bold Weight', String(t.boldWeight)],
          ['Heading Line Height', String(t.headingLineHeight)], ['Body Line Height', String(t.bodyLineHeight)],
          ['Letter Spacing', t.letterSpacing],
        ])}
        {inv('space', 'Spacing, Radii, Shadows, Borders', [
          ['Spacing Scale', pack.spacing.scale], ['Card Padding', pack.spacing.cardPadding],
          ['Section Gap', pack.spacing.sectionGap], ['Layout Density', pack.spacing.density],
          ['Card Radius', pack.radii.card], ['Pill Radius', pack.radii.pill],
          ['Panel Radius', pack.radii.panel], ['Input Radius', pack.radii.input],
          ['Card Shadow', pack.shadows.card], ['Raised Shadow', pack.shadows.raised],
          ['Border', `${pack.borders.width} ${pack.borders.style}`],
        ])}
        {inv('tune', 'Component Styles', [
          ['Buttons', pack.buttons], ['Cards', pack.cards],
          ['Header', pack.header], ['Footer', pack.footer],
          ['Icon Style', pack.iconStyle],
        ])}
        {inv('motion', 'Motion & Breakpoints', [
          ['Motion / Animation', pack.motion], ['Breakpoints', pack.breakpoints],
        ])}
        <div className="adm-inv-card">
          <h3><span className="adm-icon"><Icon name="check" size={20} /></span>Contrast Pairs (Computed)</h3>
          <ul>
            {packContrastPairs(pack).map((pair) => (
              <li key={pair.label}><span>{pair.label}</span>{aaBadge(pair.ratio)}</li>
            ))}
          </ul>
        </div>
        {pack.notes.length > 0 && (
          <div className="adm-inv-card">
            <h3><span className="adm-icon adm-icon-fire"><Icon name="warning" size={20} /></span>Pack Notes</h3>
            <ul>{pack.notes.map((n) => <li key={n}><b style={{ textAlign: 'left' }}>{n}</b></li>)}</ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** Full Admin > Themes mock: sites, Blog experiment, results, pack inventory. */
export function AdminThemes() {
  return (
    <div className="adm">
      <div className="adm-wrap">
        <header className="adm-head">
          <span className="adm-icon"><Icon name="palette" size={34} /></span>
          <h1>Themes</h1>
          <span className="adm-badge"><Icon name="lock" size={15} /> Brian Only</span>
        </header>
        <p className="adm-sub">
          Pick a theme pack per site, apply it to everyone, or A/B test two packs. One clear action per site.
        </p>
        <div className="adm-rule" role="note">
          <span className="adm-icon"><Icon name="folder" size={26} /></span>
          <span>
            <b>Self-contained theme packs:</b> all formatting — colors, typography, spacing, radii, shadows,
            borders, button / card / header / footer styles, icons, motion, breakpoints — lives inside each
            site’s own repo, e.g. Blog <code>src/themes/sage-editorial/</code> (tokens + CSS + manifest).
            <b> Admin only selects the active pack and the A/B split. Admin holds no formatting.</b>{' '}
            Adding a theme = drop in a new pack folder, zero component edits.
          </span>
        </div>
        <section className="adm-panel" aria-label="Theme pack per site">
          <h2><span className="adm-icon"><Icon name="devices" /></span>Theme Pack Per Site</h2>
          <p className="adm-sub">Blog is enabled first. Other sites join in Phase 2 once their repos carry packs.</p>
          <SiteRows />
        </section>
        <BlogExperiment />
        <ResultsScorecard />
        <PackInventory />
      </div>
    </div>
  );
}

/** Standalone dark-slate wrapper for focused Admin stories. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="adm">
      <div className="adm-wrap">
        <header className="adm-head">
          <span className="adm-icon"><Icon name="palette" size={34} /></span>
          <h1>Themes</h1>
          <span className="adm-badge"><Icon name="lock" size={15} /> Brian Only</span>
        </header>
        {children}
      </div>
    </div>
  );
}

/* ================= Token table story ================= */

export function PackTokenTable() {
  const colorKeys = Object.keys(blogThemePacks[0].colors) as Array<keyof ThemePack['colors']>;
  return (
    <div className="tok">
      <h1>Blog Theme Packs — Token Table</h1>
      <p>
        Four self-contained packs, same Home and Post layout and content — only pack tokens change.
        Each pack lives in the Blog repo at <code>src/themes/&lt;pack-id&gt;/</code> (manifest + tokens + CSS + assets).
        Admin only selects the active pack / A/B split; Admin holds no formatting.
        Contrast ratios below are computed from the hex values (WCAG relative luminance).
      </p>
      <h2>Color Tokens Per Pack</h2>
      <div className="tok-scroll">
        <table>
          <thead>
            <tr><th>Token</th>{blogThemePacks.map((p) => <th key={p.id}>{p.name} · v{p.version}</th>)}</tr>
          </thead>
          <tbody>
            {colorKeys.map((key) => (
              <tr key={key}>
                <td><b>{key}</b></td>
                {blogThemePacks.map((p) => (
                  <td key={p.id}><i className="tok-dot" style={{ background: p.colors[key] }} /><code>{p.colors[key]}</code></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Typography, Radii, Density Per Pack</h2>
      <div className="tok-scroll">
        <table>
          <thead>
            <tr><th>Token</th>{blogThemePacks.map((p) => <th key={p.id}>{p.name}</th>)}</tr>
          </thead>
          <tbody>
            {([
              ['Heading Family', (p: ThemePack) => p.typography.headingFamily],
              ['Body Family', (p: ThemePack) => p.typography.bodyFamily],
              ['Hero / Title / Body / Meta', (p: ThemePack) => `${p.typography.heroSize} / ${p.typography.titleSize} / ${p.typography.bodySize} / ${p.typography.metaSize}`],
              ['Weights (Head / Body / Bold)', (p: ThemePack) => `${p.typography.headingWeight} / ${p.typography.bodyWeight} / ${p.typography.boldWeight}`],
              ['Line Height (Head / Body)', (p: ThemePack) => `${p.typography.headingLineHeight} / ${p.typography.bodyLineHeight}`],
              ['Card / Pill Radius', (p: ThemePack) => `${p.radii.card} / ${p.radii.pill}`],
              ['Card Shadow', (p: ThemePack) => p.shadows.card],
              ['Border', (p: ThemePack) => `${p.borders.width} ${p.borders.style}`],
              ['Density', (p: ThemePack) => `${p.spacing.density} · card padding ${p.spacing.cardPadding}`],
              ['Motion', (p: ThemePack) => p.motion],
              ['Breakpoints', (p: ThemePack) => p.breakpoints],
            ] as Array<[string, (p: ThemePack) => string]>).map(([label, get]) => (
              <tr key={label}><td><b>{label}</b></td>{blogThemePacks.map((p) => <td key={p.id}>{get(p)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {blogThemePacks.map((p) => (
        <section key={p.id}>
          <h2>{p.name} — Computed Contrast Pairs</h2>
          <p>{p.description}</p>
          <div className="tok-scroll">
            <table>
              <thead><tr><th>Pair</th><th>Foreground</th><th>Background</th><th>Ratio</th><th>Verdict</th></tr></thead>
              <tbody>
                {packContrastPairs(p).map((pair) => (
                  <tr key={pair.label}>
                    <td><b>{pair.label}</b></td>
                    <td><i className="tok-dot" style={{ background: pair.fg }} /><code>{pair.fg}</code></td>
                    <td><i className="tok-dot" style={{ background: pair.bg }} /><code>{pair.bg}</code></td>
                    <td><b>{pair.ratio.toFixed(2)}:1</b></td>
                    <td>{pair.ratio >= 4.5 ? 'AA ✓' : pair.ratio >= 3 ? 'Large / Bold Only' : 'Fails — Do Not Use'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {p.notes.map((n) => <p key={n}><b>Note:</b> {n}</p>)}
        </section>
      ))}
    </div>
  );
}
