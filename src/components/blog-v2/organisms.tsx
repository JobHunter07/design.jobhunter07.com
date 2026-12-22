import React from 'react';
import { Button, CompassMark, Icon, Kicker, Logo, ProgressBar } from './atoms';
import { AudienceCard, NewsletterForm, PostCard, PROOF_ITEMS, ProofItem, ShareEntry, StatRow, TocRow, CategoryRow } from './molecules';

export function Header({ progress }: { progress?: number }) {
  const links = ['Latest', 'For Seekers', 'Talent Hunters', 'The Book', 'Building In Public', 'About'];
  return (
    <header className="bv2-header">
      <div className="bv2-wrap bv2-header-row">
        <Logo />
        <nav className="bv2-nav" aria-label="Blog">
          {links.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase().replaceAll(' ', '-')}`} aria-current={i === 0 ? 'page' : undefined}>{l}</a>
          ))}
        </nav>
        <Button variant="cta">Start Hunting →</Button>
      </div>
      {progress !== undefined ? <ProgressBar value={progress} /> : null}
    </header>
  );
}

export function Hero() {
  return (
    <section className="bv2-hero">
      <div>
        <Kicker>The Employment Journal</Kicker>
        <h1>Hiring Is Broken. We Write The Fix.</h1>
        <p className="bv2-hero-sub">No resume black hole. No mystery pay. No ghosting.</p>
        <Button variant="cta">Explore the latest articles →</Button>
      </div>
      <div className="bv2-hero-visual" role="img" aria-label="Compass on a trail map at sunrise">
        <CompassMark size={72} />
        <h2 style={{ color: 'inherit', fontSize: 32 }}>Building In Public</h2>
        <p>Real progress. Honest numbers, including $0.</p>
      </div>
    </section>
  );
}

export function ProofStrip() {
  return (
    <section className="bv2-proof" aria-label="How JobHunter07 works">
      {PROOF_ITEMS.map((item) => <ProofItem key={item.text} {...item} />)}
    </section>
  );
}

export function FeaturedCards() {
  return (
    <section className="bv2-grid-featured" aria-label="Featured posts">
      <PostCard pill="For Seekers" art="bv2-post-art-sage"
        title="Why Job Hunting Is Broken — And How We Fix It"
        summary="The current job market is frustrating, confusing, and unfair. Here's what's broken — and what needs to change." />
      <PostCard pill="Building In Public" tone="sage"
        title="Building In Public: Monday, December 21, 2026" />
      <PostCard pill="For Talent Hunters" art="bv2-post-art-cta"
        title="Employers' Groundhog Day: Reposting The Same Job Every 90 Days" />
    </section>
  );
}

export function AudienceCards() {
  return (
    <section className="bv2-audience">
      <AudienceCard icon="groups" title="Seekers"
        text="Get honest advice, proven strategies, and tools to land the right job." cta="Start reading" />
      <AudienceCard icon="apartment" title="Talent Hunters"
        text="Find better candidates and modern hiring solutions." cta="Learn more" />
    </section>
  );
}

export function CommunityBand() {
  return (
    <section className="bv2-community">
      <Icon name="forum" size={32} />
      <div style={{ flex: 1, minWidth: 220 }}>
        <h2 style={{ fontSize: 26 }}>Join the JobHunter07 Community</h2>
        <p className="bv2-meta">One email. Real numbers. No spam.</p>
      </div>
      <NewsletterForm />
    </section>
  );
}

/** Option 8: newsletter card + 3-column grid footer. */
export function Footer() {
  const cols: [string, string[]][] = [
    ['Read', ['Latest', 'Categories', 'The Book']],
    ['Product', ['Hunt', 'Bounty', 'Founding Member']],
    ['Community', ['Slack', 'Forum', 'Feedback']],
  ];
  return (
    <footer className="bv2-footer">
      <div className="bv2-wrap">
        <section className="bv2-card bv2-newsletter" aria-label="Newsletter">
          <div>
            <h2 style={{ fontSize: 28 }}>Get The Trail Report</h2>
            <p className="bv2-meta">One email. Real numbers. No spam.</p>
          </div>
          <NewsletterForm />
        </section>
        <div className="bv2-footer-grid">
          <div>
            <Logo />
            <p style={{ marginTop: 14 }}>Either side hunts. Neither is prey.</p>
          </div>
          {cols.map(([h, items]) => (
            <nav key={h} aria-label={h}>
              <h3>{h}</h3>
              <ul>{items.map((i) => <li key={i}><a href="#footer">{i}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="bv2-legal">
          <span>Blog version · <a href="#releases">Release Notes</a> · <a href="#sitemap">Sitemap</a> · <a href="#llms">llms.txt</a></span>
          <a href="#top">Back To Top ↑</a>
        </div>
      </div>
    </footer>
  );
}

/** Option 11 variant: inline newsletter row inside footer. */
export function FooterInline() {
  return (
    <footer className="bv2-footer">
      <div className="bv2-wrap">
        <section className="bv2-newsletter" aria-label="Newsletter" style={{ marginBottom: 8 }}>
          <h2 style={{ fontSize: 26 }}>Get The Trail Report</h2>
          <NewsletterForm />
        </section>
        <div className="bv2-legal">
          <span>Blog version · <a href="#releases">Release Notes</a> · <a href="#sitemap">Sitemap</a> · <a href="#llms">llms.txt</a></span>
          <a href="#top">Back To Top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function Sidebar() {
  return (
    <aside className="bv2-sidebar">
      <section className="bv2-card bv2-side-box">
        <h3>$7 Fuel The Hunt</h3>
        <p className="bv2-meta">Support independent hiring advocacy with a $7 monthly micro-contribution.</p>
        <p style={{ marginTop: 12 }}><Button variant="cta">Support JobHunter07</Button></p>
      </section>
      <section className="bv2-card bv2-side-box">
        <h3>On This Trail</h3>
        <TocRow label="1. The Ghost Job Epidemic" active />
        <TocRow label="2. The Cost of Application Churn" />
        <TocRow label="3. Fixing the Feedback Loop" />
        <TocRow label="4. Building an Open Market" />
      </section>
      <section className="bv2-card bv2-side-box">
        <h3>Brian Keith Davis</h3>
        <p className="bv2-meta">Editor &amp; Founder of JobHunter07. Building transparency in hiring.</p>
        <p className="bv2-read" style={{ marginTop: 8 }}>Follow @kbdavis007</p>
      </section>
      <section className="bv2-card bv2-side-box">
        <h3>Categories</h3>
        {['For Seekers', 'Talent Hunters', 'The Book', 'Building In Public'].map((c) => (
          <CategoryRow key={c} name={c} />
        ))}
      </section>
      <section className="bv2-card bv2-side-box">
        <h3>Latest</h3>
        <CategoryRow name="The 30-Day Ghosting Rule" />
        <CategoryRow name="Negotiating When They Hide the Range" />
        <CategoryRow name="Why Cover Letters Are Dead" />
      </section>
      <section className="bv2-card bv2-side-box">
        <h3><Icon name="book" size={20} /> The Employment Collapse</h3>
        <a className="bv2-read" href="#book">Read excerpt →</a>
      </section>
      <section className="bv2-card bv2-side-box">
        <h3>Join The Trailhead</h3>
        <p className="bv2-meta">Seekers and Talent Hunters, building the fix together.</p>
        <p style={{ marginTop: 12 }}><Button variant="sage">Join Slack</Button></p>
      </section>
    </aside>
  );
}

export function TitleCard() {
  return (
    <section className="bv2-card bv2-title-card">
      <Kicker>For Seekers</Kicker>
      <h1>Why Job Hunting Is Broken — And How We Fix It</h1>
      <p className="bv2-lede">The current job market is frustrating, confusing, and unfair. Here&apos;s what&apos;s broken — and what needs to change.</p>
      <p className="bv2-meta" style={{ marginTop: 14 }}>Brian Keith Davis · December 21, 2026 · 6 min read</p>
      <ShareEntry />
    </section>
  );
}

export function BodyCard() {
  return (
    <section className="bv2-card">
      <h2 style={{ fontSize: 32, marginBottom: 12 }}>The Ghost Job Epidemic</h2>
      <p>Employers post roles with no stated pay, then go silent. Seekers apply into a black hole and hear nothing back.</p>
      <div className="bv2-pullquote">The hiring process isn&apos;t just inefficient. It has become an uncompensated full-time job of endless ghosting.</div>
      <StatRow />
      <h2 style={{ fontSize: 32, marginBottom: 12 }}>Building A Human-First Alternative</h2>
      <p>Five hard gates before any match, a 0–100 Fit Score, and a 48-hour reply clock. Either side hunts, neither is prey — the target is always the role.</p>
    </section>
  );
}

export function ReaderCard() {
  return (
    <section className="bv2-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
      <h3 style={{ fontSize: 22 }}>Was This Useful?</h3>
      <span className="bv2-stars" aria-label="Rate this post">
        {[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="star" size={26} />)}
      </span>
      <span style={{ display: 'inline-flex', gap: 10, color: 'inherit' }}>
        <Icon name="thumb" /> <Icon name="share" />
      </span>
    </section>
  );
}

export function RelatedPosts() {
  return (
    <section className="bv2-related" aria-label="Related posts">
      <PostCard pill="For Seekers" title="The 30-Day Ghosting Rule" />
      <PostCard pill="For Seekers" art="bv2-post-art-sage" title="Negotiating When They Hide the Range" />
      <PostCard pill="Career Advice" art="bv2-post-art-cta" title="Why Cover Letters Are Dead" />
    </section>
  );
}
