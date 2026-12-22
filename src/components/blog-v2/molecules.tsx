import React from 'react';
import { Button, CategoryPill, Chip, Icon, TextInput, type IconName } from './atoms';

export const PROOF_ITEMS: { icon: IconName; text: string }[] = [
  { icon: 'verified', text: '5 hard gates before any match' },
  { icon: 'chart', text: '0–100 Fit Score' },
  { icon: 'schedule', text: '48-hour reply clock' },
  { icon: 'money', text: '$0 for seekers' },
];
export function ProofItem({ icon, text }: { icon: IconName; text: string }) {
  return <div className="bv2-proof-item"><Icon name={icon} /><span>{text}</span></div>;
}

export function PostCard({ pill, tone = 'cta', art = '', title, summary }: {
  pill: string; tone?: 'cta' | 'sage'; art?: string; title: string; summary?: string;
}) {
  return (
    <article className="bv2-post-card">
      <div className={`bv2-post-art ${art}`}><CategoryPill tone={tone}>{pill}</CategoryPill></div>
      <div className="bv2-post-body">
        <h3>{title}</h3>
        {summary ? <p className="bv2-meta" style={{ fontSize: 16 }}>{summary}</p> : null}
        <a className="bv2-read" href="#post">Read more →</a>
      </div>
    </article>
  );
}

export function CategoryRow({ name }: { name: string }) {
  return <div className="bv2-row"><span>{name}</span></div>;
}
export function TocRow({ label, active = false }: { label: string; active?: boolean }) {
  return <div className={`bv2-row ${active ? 'bv2-toc-active' : ''}`}><span>{label}</span></div>;
}

export function ShareEntry() {
  return (
    <div className="bv2-share" aria-label="Share this post">
      <strong>Share</strong>
      {['in', 'X', 'bsky', 'wa', 'link'].map((s) => (
        <span className="bv2-share-dot" key={s} aria-label={`Share on ${s}`}>{s}</span>
      ))}
      <Chip>Job Search</Chip><Chip>Market Reform</Chip><Chip>Transparency</Chip>
    </div>
  );
}

export function StatRow() {
  const stats: [string, string][] = [
    ['87%', 'never stated pay'],
    ['7', 'cleared the pay floor'],
    ['48-hour', 'reply clock'],
  ];
  return (
    <div className="bv2-stat-row">
      {stats.map(([n, label]) => (
        <div className="bv2-stat" key={label}><strong>{n}</strong><span className="bv2-meta">{label}</span></div>
      ))}
    </div>
  );
}

export function NewsletterForm({ button = 'Join Free' }: { button?: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <TextInput label="Email address" placeholder="you@email.com" />
      <Button variant="cta">{button}</Button>
    </form>
  );
}

export function AudienceCard({ icon, title, text, cta }: {
  icon: IconName; title: string; text: string; cta: string;
}) {
  return (
    <section className="bv2-card bv2-audience-card">
      <Icon name={icon} size={44} />
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: 28 }}>{title}</h3>
        <p className="bv2-meta" style={{ fontSize: 16 }}>{text}</p>
      </div>
      <Button variant="cta">{cta} →</Button>
    </section>
  );
}
