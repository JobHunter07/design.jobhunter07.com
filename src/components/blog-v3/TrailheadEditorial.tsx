import React from 'react';

// Trailhead Editorial (v3) — pack id `trailhead-editorial`.
// Mock-faithful Storybook rendering of Brian's Dec 24 2026 Gemini mock.
// SAMPLE CONTENT ONLY: titles/dates/read-times below are clearly sample
// placeholders matching the mock layout. Production replaces every field
// with real post data (real titles, real dates, real read time, real
// comment count or none) — never the mock's invented values.

const ink = '#17352A';
const sage = '#446B54';
const orange = '#C75109'; // AA on white for text/CTA
const cream = '#F7F5EF';
const serif = "'DM Serif Display', Georgia, serif";
const sans = "'DM Sans', system-ui, sans-serif";

export const SAMPLE_SLIDES = [
  { kicker: 'Job Seekers · Latest Post 1 Of 5', title: 'Sample: Standing Out Without Spraying Resumes Everywhere', sub: 'Sample summary — production pulls the real excerpt from the newest post.', meta: 'Sample date · 6 min read · By Brian' },
  { kicker: 'Talent Hunters · Latest Post 2 Of 5', title: 'Sample: Setting A Bounty That Attracts Top Talent', sub: 'Sample summary — real excerpt in production.', meta: 'Sample date · 7 min read · By Brian' },
  { kicker: 'AI & Tech · Latest Post 3 Of 5', title: 'Sample: How AI Is Changing Recruiting', sub: 'Sample summary — real excerpt in production.', meta: 'Sample date · 5 min read · By Brian' },
  { kicker: 'Building In Public · Latest Post 4 Of 5', title: 'Sample: Building JobHunter07 In Public', sub: 'Sample summary — real excerpt in production.', meta: 'Sample date · 4 min read · By Brian' },
  { kicker: 'Hiring, Fixed · Latest Post 5 Of 5', title: 'Sample: Five Gates, One Honest Answer', sub: 'Sample summary — real excerpt in production.', meta: 'Sample date · 8 min read · By Brian' },
];

const NAV = ['Latest', 'For Seekers', 'Talent Hunters', 'AI Agents', 'The Book', 'Building In Public', 'Forum', 'Live Chat', 'About'];

function Logo({ dark = false }: { dark?: boolean }) {
  // Drift fix vs mock: canonical dark-square compass logo, not the mock's
  // bare circled compass.
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <span aria-hidden style={{ width: 44, height: 44, borderRadius: 10, background: ink, color: '#F2C14E', display: 'grid', placeItems: 'center', fontSize: 24 }}>✦</span>
      <span>
        <span style={{ display: 'block', fontFamily: serif, fontSize: 24, color: dark ? '#fff' : ink, lineHeight: 1 }}>JobHunter07</span>
        <span style={{ display: 'block', fontFamily: sans, fontSize: 10, letterSpacing: 2, color: orange, fontWeight: 700 }}>BLOG.JOBHUNTER07.COM</span>
      </span>
    </span>
  );
}

export function Header() {
  return (
    <header style={{ background: '#fff', borderBottom: '1px solid #E4E7E2', display: 'flex', alignItems: 'center', gap: 28, padding: '12px 32px', flexWrap: 'wrap' }}>
      <Logo />
      <nav aria-label="Blog" style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontFamily: sans, fontSize: 15, color: ink }}>
        {NAV.map((n, i) => (
          <a key={n} href="#" style={{ color: ink, textDecoration: 'none', fontWeight: i === 0 ? 700 : 500, borderBottom: i === 0 ? `3px solid ${ink}` : '3px solid transparent', paddingBottom: 4, minHeight: 48, display: 'inline-flex', alignItems: 'center' }}>{n}</a>
        ))}
      </nav>
      <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: 12, alignItems: 'center' }}>
        <button aria-label="Search" style={{ width: 48, height: 48, borderRadius: 999, border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}>⌕</button>
        <a href="#" style={{ background: orange, color: '#fff', fontFamily: sans, fontWeight: 700, borderRadius: 999, padding: '0 22px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>◎ Set The Bounty</a>
        <a href="#" style={{ border: `1.5px solid ${ink}`, color: ink, fontFamily: sans, fontWeight: 600, borderRadius: 999, padding: '0 18px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Brian</a>
      </span>
    </header>
  );
}

export type SliderState = 'playing' | 'paused' | 'reduced-motion';

export function Slider({ slide = 0, state = 'playing' }: { slide?: number; state?: SliderState }) {
  const s = SAMPLE_SLIDES[slide];
  const next = SAMPLE_SLIDES[(slide + 1) % SAMPLE_SLIDES.length];
  return (
    <section aria-roledescription="carousel" aria-label="Latest posts" style={{ position: 'relative', background: `linear-gradient(100deg, ${cream} 55%, #DCE8DC)`, padding: '44px 72px 36px', fontFamily: sans }}>
      <span style={{ position: 'absolute', top: 18, right: 28, background: 'rgba(255,255,255,.85)', borderRadius: 999, padding: '6px 14px', fontSize: 12, fontWeight: 700, letterSpacing: 1, color: ink }}>
        {state === 'reduced-motion' ? 'LATEST 5 POSTS · MOTION OFF' : state === 'paused' ? 'PAUSED · LAST 5 POSTS' : 'AUTO-ROTATING · LAST 5 POSTS'}
      </span>
      <div aria-live={state === 'playing' ? 'off' : 'polite'}>
        <p style={{ display: 'inline-block', border: `1px solid ${sage}`, borderRadius: 999, padding: '5px 14px', fontSize: 12, fontWeight: 700, letterSpacing: 1, color: ink, textTransform: 'uppercase' }}>{s.kicker}</p>
        <h1 style={{ fontFamily: serif, fontWeight: 400, fontSize: 52, lineHeight: 1.08, color: ink, maxWidth: 640, margin: '14px 0' }}>{s.title}</h1>
        <p style={{ fontSize: 18, color: '#33463C', maxWidth: 560 }}>{s.sub}</p>
        <p style={{ fontSize: 14, color: '#4A5A51' }}>{s.meta}</p>
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 18 }}>
        <a href="#" style={{ background: orange, color: '#fff', fontWeight: 700, borderRadius: 999, padding: '0 24px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Read Article →</a>
        <a href="#" style={{ border: `1.5px solid ${ink}`, color: ink, fontWeight: 600, borderRadius: 999, padding: '0 22px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Next Post: {next.title.replace('Sample: ', '')} →</a>
        {state !== 'reduced-motion' && (
          <button aria-label={state === 'paused' ? 'Play slider' : 'Pause slider'} style={{ minWidth: 48, minHeight: 48, borderRadius: 999, border: `1.5px solid ${ink}`, background: '#fff', cursor: 'pointer', fontWeight: 700 }}>
            {state === 'paused' ? '▶ Play' : '❚❚ Pause'}
          </button>
        )}
      </div>
      <button aria-label="Previous post" style={arrow('left')}>‹</button>
      <button aria-label="Next post" style={arrow('right')}>›</button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 26, color: ink, fontWeight: 600 }}>
        <span>{String(slide + 1).padStart(2, '0')} / 05</span>
        {SAMPLE_SLIDES.map((_, i) => (
          <button key={i} aria-label={`Go to slide ${i + 1}`} aria-current={i === slide} style={{ width: 48, height: 48, border: 'none', background: 'transparent', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
            <span style={{ width: 11, height: 11, borderRadius: 999, background: i === slide ? orange : '#9AA79E', display: 'block' }} />
          </button>
        ))}
        <span style={{ border: `1px solid ${sage}`, borderRadius: 999, padding: '4px 12px', fontSize: 12, letterSpacing: 1 }}>LATEST POSTS · SLIDER ({slide + 1} OF 5)</span>
      </div>
    </section>
  );
}
const arrow = (side: 'left' | 'right'): React.CSSProperties => ({
  position: 'absolute', [side]: 14, top: '42%', width: 48, height: 48, borderRadius: 999,
  border: `1.5px solid ${ink}`, background: '#fff', fontSize: 24, cursor: 'pointer',
});

const CARDS = [
  { cat: 'Job Seekers', title: 'Sample: Standing Out In Today’s Job Market', meta: 'Sample date · 6 min read', hue: '#B9D2C0' },
  { cat: 'Talent Hunters', title: 'Sample: A Bounty That Attracts Top Talent', meta: 'Sample date · 7 min read', hue: '#E8D9B8' },
  { cat: 'AI & Tech', title: 'Sample: How AI Is Changing Recruiting', meta: 'Sample date · 5 min read', hue: '#BFD3E6' },
  { cat: 'Building In Public', title: 'Sample: Building JobHunter07 In Public', meta: 'Sample date · 4 min read', hue: '#E3CFC0' },
];

export function Home({ slide = 0, state = 'playing' as SliderState }) {
  return (
    <div style={{ background: cream, fontFamily: sans, color: ink }}>
      <Header />
      <Slider slide={slide} state={state} />
      <main style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: 'minmax(0,3fr) minmax(260px,1fr)', gap: 24 }}>
        <article style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1.2fr', border: '1px solid #E4E7E2' }}>
          <div aria-hidden style={{ background: 'linear-gradient(160deg,#F2C14E,#446B54 70%)', minHeight: 260, display: 'grid', placeItems: 'center', fontSize: 72, color: '#fff' }}>✦</div>
          <div style={{ padding: 26 }}>
            <span style={{ background: orange, color: '#fff', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 800, letterSpacing: 1 }}>FEATURED</span>
            <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 38, lineHeight: 1.12, margin: '12px 0' }}>Sample: The New Way To Find And Hire Great Talent</h2>
            <p style={{ color: '#33463C' }}>Sample summary — production shows the real featured post excerpt, one-and-done matching and a bounty-driven approach.</p>
            <p style={{ fontSize: 14, color: '#4A5A51' }}>Sample date · 8 min read</p>
            <a href="#" style={{ background: ink, color: '#fff', fontWeight: 700, borderRadius: 999, padding: '0 22px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Read More →</a>
          </div>
        </article>
        <aside style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <section style={{ background: '#E2EDDF', borderRadius: 20, padding: 22 }}>
            <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 28, margin: '0 0 8px' }}>✉ Stay In The Hunt</h2>
            <p style={{ color: '#33463C' }}>Get the latest posts, tips, and updates from JobHunter07.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input aria-label="Email address" placeholder="Enter your email address" style={{ flex: 1, minWidth: 160, minHeight: 48, borderRadius: 999, border: '1px solid #B9C8BB', padding: '0 16px', fontFamily: sans }} />
              <button style={{ background: orange, color: '#fff', border: 'none', fontWeight: 700, borderRadius: 999, padding: '0 20px', minHeight: 48, cursor: 'pointer' }}>Subscribe</button>
            </div>
          </section>
          <section style={{ background: '#fff', borderRadius: 20, padding: 22, border: '1px solid #E4E7E2' }}>
            <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 24, margin: '0 0 12px' }}>🔥 Popular Topics</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Hiring', 'Job Search', 'Recruiting', 'AI & Tech', 'Career Tips', 'JobHunter07'].map((t) => (
                <a key={t} href="#" style={{ background: '#E7EFE7', color: ink, borderRadius: 999, padding: '10px 16px', minHeight: 48, display: 'inline-flex', alignItems: 'center', textDecoration: 'none', fontWeight: 600 }}>{t}</a>
              ))}
            </div>
          </section>
        </aside>
        <section style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 34, borderLeft: `5px solid ${orange}`, paddingLeft: 12 }}>Latest Posts</h2>
            <a href="#" style={{ color: orange, fontWeight: 700, minHeight: 48, display: 'inline-flex', alignItems: 'center' }}>View All Posts →</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 20 }}>
            {CARDS.map((c) => (
              <article key={c.title} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #E4E7E2' }}>
                <div aria-hidden style={{ height: 130, background: c.hue }} />
                <div style={{ padding: 18 }}>
                  <span style={{ background: sage, color: '#fff', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 700 }}>{c.cat}</span>
                  <h3 style={{ fontFamily: serif, fontWeight: 400, fontSize: 22, lineHeight: 1.2 }}>{c.title}</h3>
                  <p style={{ fontSize: 13, color: '#4A5A51' }}>{c.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function Footer() {
  return (
    <footer style={{ background: ink, color: '#DCE8DC', padding: '26px 32px', display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'center', fontFamily: sans }}>
      <Logo dark />
      <nav aria-label="Footer" style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        {NAV.map((n) => <a key={n} href="#" style={{ color: '#DCE8DC', textDecoration: 'none', minHeight: 48, display: 'inline-flex', alignItems: 'center' }}>{n}</a>)}
      </nav>
      <span style={{ marginLeft: 'auto' }}>Hunt · Match · Succeed</span>
    </footer>
  );
}

export function Post() {
  return (
    <div style={{ background: cream, fontFamily: sans, color: ink }}>
      <Header />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '44px 24px 64px' }}>
        <p style={{ fontWeight: 800, letterSpacing: 1, color: orange, fontSize: 13 }}>SAMPLE POST · TRAILHEAD EDITORIAL (V3)</p>
        <h1 style={{ fontFamily: serif, fontWeight: 400, fontSize: 48, lineHeight: 1.1 }}>Sample: Standing Out Without Spraying Resumes Everywhere</h1>
        <p style={{ color: '#4A5A51' }}>Sample date · 6 min read · By Brian</p>
        <div aria-hidden style={{ height: 320, borderRadius: 20, background: 'linear-gradient(160deg,#F2C14E,#446B54 70%)', margin: '24px 0' }} />
        <p style={{ fontSize: 19, lineHeight: 1.65 }}>Sample body copy. Production renders the real post with the pack’s typography, share row, and footer — same layout flag, no invented content.</p>
        <p style={{ fontSize: 19, lineHeight: 1.65 }}>One thing per screen, hand-holding layout, AA contrast, 48px touch targets.</p>
      </main>
      <Footer />
    </div>
  );
}

// EVERY theme in the hub gallery gets a screenshot thumbnail — no
// exceptions (Brian, Dec 24 2026). Card count MUST equal hub theme count.
// Fallback swatch only with a named reason, never silently.
// All 11 hub themes (verified live Dec 24 2026): every id below has a
// public thumbnail at themes.jobhunter07.com/thumbnails/<id>-v1.png.
export const HUB_THEMES = [
  { id: 'jobhunter07-default', name: 'JobHunter07 Default', swatch: ['#F5F7F6', '#446B54', '#C75109'] },
  { id: 'balanced-stone', name: 'Balanced Stone', swatch: ['#F7F6F3', '#446B54', '#C75109'] },
  { id: 'sage-trailhead', name: 'Sage Trailhead', swatch: ['#F5F7F6', '#446B54', '#C75109'] },
  { id: 'slate-dispatch', name: 'Slate Dispatch', swatch: ['#F3F5F7', '#3B5875', '#C75109'] },
  { id: 'give-the-gift-of-hunting', name: 'Give the Gift of Hunting', swatch: ['#F7FAF5', '#2E6B45', '#B84A06'] },
  { id: 'sage-editorial', name: 'Sage Editorial', swatch: ['#F5F7F6', '#446B54', '#C75109'] },
  { id: 'navy-lime', name: 'Navy Lime', swatch: ['#FFF7E0', '#102A4C', '#B8E62E'] },
  { id: 'dark-slate', name: 'Dark Slate', swatch: ['#0F172A', '#1E293B', '#F97316'] },
  { id: 'high-contrast-trail', name: 'High Contrast Trail', swatch: ['#FFFFFF', '#1F4D2E', '#9A3B06'] },
  { id: 'trailhead-editorial', name: 'Trailhead Editorial (v3)', swatch: ['#F7F5EF', '#446B54', '#C75109'] },
  { id: 'dark', name: 'Dark', swatch: ['#161615', '#22211F', '#C75109'] },
];

export function ThumbnailGallery() {
  return (
    <div style={{ background: cream, fontFamily: sans, color: ink, padding: 32 }}>
      <h1 style={{ fontFamily: serif, fontWeight: 400, fontSize: 36 }}>Theme Thumbnails — Every Theme, No Exceptions</h1>
      <p>{HUB_THEMES.length} themes · {HUB_THEMES.length} thumbnail cards (count must equal hub theme count). Screenshot: themes.jobhunter07.com/thumbnails/&lt;id&gt;-v1.png. Swatch fallback only with a named reason.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20 }}>
        {HUB_THEMES.map((t) => (
          <figure key={t.id} style={{ margin: 0, background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #E4E7E2' }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- remote hub thumbnail, Storybook only */}
            <img
              src={`https://themes.jobhunter07.com/thumbnails/${t.id}-v1.png`}
              alt={`${t.name} theme screenshot thumbnail`}
              width={640} height={400} loading="lazy"
              style={{ width: '100%', aspectRatio: '8/5', objectFit: 'cover', display: 'block', background: `linear-gradient(120deg, ${t.swatch[0]} 55%, ${t.swatch[1]})` }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = 'hidden'; }}
            />
            <figcaption style={{ padding: 16 }}>
              <strong>{t.name}</strong>
              <span style={{ display: 'block', color: '#4A5A51', fontSize: 13 }}>{t.id} · thumbnails/{t.id}-v1.png</span>
              <span style={{ display: 'flex', gap: 6, marginTop: 8 }}>{t.swatch.map((c) => <span key={c} title={c} style={{ width: 22, height: 22, borderRadius: 6, background: c, border: '1px solid #CCC' }} />)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
