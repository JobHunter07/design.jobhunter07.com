import React from 'react';
import { blogV2 } from '../../design/tokens/blog-v2';
import './blog-v2.css';

/** Wrapper that injects v2 tokens as CSS variables. */
export function BlogV2Root({ children }: { children: React.ReactNode }) {
  const c = blogV2.color;
  const style = {
    '--bv2-page': c.page, '--bv2-sage': c.sage, '--bv2-sage-dark': c.sageDark,
    '--bv2-ink': c.ink, '--bv2-card': c.card, '--bv2-pale': c.paleSage,
    '--bv2-border': c.border, '--bv2-cta': c.cta, '--bv2-title': c.title,
    '--bv2-meta': c.meta, '--bv2-lines': c.lines, '--bv2-white': c.white, '--bv2-gold': c.gold,
    '--bv2-serif': blogV2.font.serif, '--bv2-sans': blogV2.font.sans,
  } as React.CSSProperties;
  return <div className="bv2" style={style}>{children}</div>;
}

/** Material Design icon (inline SVG path, 24px grid). */
const PATHS: Record<string, string> = {
  verified: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z',
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
  schedule: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z',
  money: 'M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  thumb: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  search: 'M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',
  arrow: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  groups: 'M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  apartment: 'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z',
  book: 'M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z',
  forum: 'M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .24.04.48.09.69l-7.05 4.11a2.99 2.99 0 1 0 0 4.4l7.12 4.16c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.92z',
};
export type IconName = keyof typeof PATHS;
export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-material-icon={name}>
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Compass mark: gold ring + burnt-orange needle. */
export function CompassMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="17" fill="none" stroke={blogV2.color.gold} strokeWidth="3" />
      <polygon points="24,10 29,29 24,25 19,29" fill={blogV2.color.cta} />
      <circle cx="24" cy="24" r="2.6" fill={blogV2.color.gold} />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="bv2-logo" href="#top" aria-label="JobHunter07 Blog home">
      <span className="bv2-logo-tile"><CompassMark /></span>
      <span>
        <span className="bv2-wordmark">JobHunter07</span>
        <br />
        <span className="bv2-subline">BLOG.JOBHUNTER07.COM</span>
      </span>
    </a>
  );
}

export function Button({ variant = 'sage', children, href = '#' }: {
  variant?: 'sage' | 'cta' | 'outline'; children: React.ReactNode; href?: string;
}) {
  return <a className={`bv2-btn bv2-btn-${variant}`} href={href}>{children}</a>;
}
export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="bv2-chip">{children}</span>;
}
export function CategoryPill({ tone = 'cta', children }: { tone?: 'cta' | 'sage'; children: React.ReactNode }) {
  return <span className={`bv2-pill bv2-pill-${tone}`}>{children}</span>;
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="bv2-kicker">{children}</p>;
}
export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="bv2-badge">{children}</span>;
}
export function Divider() { return <hr className="bv2-divider" />; }
export function ProgressBar({ value = 36 }: { value?: number }) {
  return <div className="bv2-progress" aria-hidden="true"><div style={{ width: `${value}%` }} /></div>;
}
export function TextInput({ label, placeholder }: { label: string; placeholder: string }) {
  return <input className="bv2-input" type="email" aria-label={label} placeholder={placeholder} />;
}

export function TokenSwatches() {
  const entries = Object.entries(blogV2.color);
  return (
    <div className="bv2-swatch-grid">
      {entries.map(([name, hex]) => (
        <div className="bv2-swatch" key={name}>
          <div style={{ background: hex }} />
          <p><strong>{name}</strong><br />{hex}</p>
        </div>
      ))}
    </div>
  );
}
export function TypeScale() {
  return (
    <div>
      <Kicker>The Employment Journal</Kicker>
      <h1 style={{ fontSize: 64, lineHeight: 1.02 }}>Hiring Is Broken.</h1>
      <h2 style={{ fontSize: 44 }}>We Write The Fix.</h2>
      <h3 style={{ fontSize: 32 }}>Title Case Headings, Serif</h3>
      <p style={{ fontSize: 17 }}>Body copy in DM Sans, sentence case. No resume black hole. No mystery pay. No ghosting.</p>
      <p className="bv2-meta">Meta 14px — Brian Keith Davis · December 21, 2026 · 6 min read</p>
    </div>
  );
}
