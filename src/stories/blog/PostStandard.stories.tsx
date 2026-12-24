import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Blog Post Standard (Brian, Dec 20 2026 — mocks approved, "ship it to
// story book"). Official standard mirror of blog docs/post-spec.md.
// Rule layers: 1 Global (every post) -> 2 Category -> 3 Per-Post.

const ink = '#17352a';
const fire = '#e86a17';
const sage = '#315f4a';
const cream = '#fffdf7';
const line = '#ddd2b8';

const wrap: React.CSSProperties = {
  maxWidth: 860, margin: '0 auto', padding: 24, fontFamily: 'system-ui',
  color: ink, background: cream, boxSizing: 'border-box',
};
const serif: React.CSSProperties = { fontFamily: 'Georgia,serif' };
const kicker: React.CSSProperties = {
  fontFamily: "'DM Sans', system-ui, sans-serif", color: '#c6530a', fontWeight: 800, fontSize: 12, letterSpacing: '.12em',
};
const box = (bg: string, border: string): React.CSSProperties => ({
  background: bg, border: `1px solid ${border}`, borderRadius: 12,
  padding: '13px 16px', margin: '12px 0', lineHeight: 1.5,
});

function ShareRow({ label }: { label: string }) {
  const pill = (bg: string): React.CSSProperties => ({
    background: bg, color: '#fff', borderRadius: 999, padding: '8px 12px',
    fontWeight: 700, fontSize: 13,
  });
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '14px 0', padding: '12px 0', borderTop: '1px solid #e7eadf', borderBottom: '1px solid #e7eadf' }}>
      <strong style={{ marginRight: 4 }}>{label}</strong>
      <span style={pill(fire)}>Share…</span>
      <span style={pill(ink)}>LinkedIn</span>
      <span style={pill(ink)}>X</span>
      <span style={pill(ink)}>Bluesky</span>
      <span style={pill(ink)}>WhatsApp</span>
      <span style={pill(ink)}>Copy Link</span>
    </div>
  );
}

function Badge({ bg, label, feature, note }: { bg: string; label: string; feature: string; note: string }) {
  return (
    <aside style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', border: '2px solid #446b54', background: '#eef6ec', borderRadius: 14, padding: '14px 18px', margin: '12px 0' }}>
      <span style={{ background: bg, color: '#fff', borderRadius: 999, padding: '4px 12px', fontWeight: 800, fontSize: 13 }}>{label}</span>
      <strong>{feature}</strong><span>{note}</span>
    </aside>
  );
}

function GlobalPostDesign() {
  return (
    <div style={wrap}>
      <div style={{ background: ink, color: '#fff', padding: '12px 16px', borderRadius: 12, display: 'flex', justifyContent: 'space-between' }}>
        <strong>JobHunter07 Blog</strong><span>Start Hunting</span>
      </div>
      <p style={{ ...kicker, marginTop: 18 }}>CATEGORY · FEATURE STATUS IF NEEDED</p>
      <h1 style={{ ...serif, fontSize: 32, lineHeight: 1.1, margin: '8px 0' }}>Title In My Words, Keyword Clear</h1>
      <p style={{ color: '#68766d', fontSize: 13, margin: 0 }}>Brian Davis · Date · Read time · Series position</p>
      <ShareRow label="Share" />
      <div style={{ height: 170, borderRadius: 12, background: `linear-gradient(135deg,${sage},${fire})`, color: '#fff', display: 'flex', alignItems: 'flex-end', padding: 16, ...serif, fontSize: 24 }}>
        Unique Hero — Never Reused
      </div>
      <div style={box('#eef6ec', '#b9c8b4')}><strong>Payoff up front:</strong> what you get — income, health, or action you can use today.</div>
      <p style={{ lineHeight: 1.55 }}>First person, in my words. Every factual claim linked inline to its original source. A visual every 250–400 words, hero plus at least three inline, none reused.</p>
      <Badge bg={ink} label="● Live — verified" feature="Feature Status" note="Live verified with date + link, or Building / Planning / Idea — honest state, never dressed up." />
      <div style={box('#fff1df', '#f0c9a0')}>
        <strong>Do This Today</strong>
        <ol style={{ margin: '8px 0 0' }}><li>Step one</li><li>Step two</li><li>Step three</li></ol>
      </div>
      <SourcesBlock />
      <ShareRow label="Share" />
      <p style={{ color: '#68766d', fontSize: 13 }}>Feedback stars · Comments · Related posts · Footer version linked to Release Notes. Top and bottom shares carry the same unique rotating hooks, app-first on touch devices.</p>
    </div>
  );
}

function SourcesBlock() {
  const card: React.CSSProperties = { background: '#fff', border: `1px solid ${line}`, borderRadius: 12, padding: 12, margin: '10px 0' };
  const meta: React.CSSProperties = { color: '#68766d', fontSize: 13 };
  return (
    <section>
      <h2 style={{ ...serif, fontSize: 24 }}>Sources &amp; Credit</h2>
      <div style={box('#eef6ec', '#b9c8b4')}>
        Ghosting costs employers candidates they already paid to attract —{' '}
        <a href="#" style={{ color: '#1464d2', fontWeight: 650 }}>original study, author, date ↗</a>.
        My own inbox data: 352 recruiter emails, Dec 2026{' '}
        <span style={{ background: '#fff1df', color: '#c6530a', borderRadius: 999, padding: '2px 8px', fontSize: 11, fontWeight: 800 }}>JOBHUNTER07 DATA</span>
      </div>
      <div style={card}><strong>1 · Original Source Title ↗</strong><br /><span style={meta}>Author / Organization · Published date · Accessed Dec 20, 2026</span><br />Backs: the claim above. Credit where due — original URL, never an aggregator.</div>
      <div style={card}><strong>2 · JobHunter07 Data</strong><br /><span style={meta}>My recruiter inbox · 352 emails · Method stated</span><br />Backs: numbers from my own hunt. Labelled as our data, not external research. Opinion is labelled opinion.</div>
      <h2 style={{ ...serif, fontSize: 24 }}>Go Deeper</h2>
      <div style={card}><strong>▶ YouTube: Video Title ↗</strong><br /><span style={meta}>Channel · Length</span><br />Why watch: see the process step by step.</div>
      <div style={card}><strong>Official Docs / Tool ↗</strong><br /><span style={meta}>Publisher</span><br />Why read: do it yourself today.</div>
      <div style={card}><strong>Next Post In Series →</strong><br /><span style={meta}>JobHunter07 Blog</span><br />Continue the hunt.</div>
    </section>
  );
}

function SourcesAndGoDeeper() {
  return (
    <div style={wrap}>
      <p style={kicker}>GLOBAL RULE · EVERY POST</p>
      <h1 style={{ ...serif, fontSize: 30 }}>Proof, Credit, And Where To Go Next</h1>
      <p style={{ lineHeight: 1.55 }}>No claim without proof. Researcher collects sources before drafting, Editor verifies each link resolves and supports the claim, Approver rejects unsourced claims. Go Deeper is curated further reading — distinct from proof citations, no undisclosed affiliate links.</p>
      <SourcesBlock />
    </div>
  );
}

function FeatureStatusBadges() {
  return (
    <div style={wrap}>
      <p style={kicker}>FEATURE TRUTH RULE</p>
      <h1 style={{ ...serif, fontSize: 30 }}>Live Means Live</h1>
      <p style={{ lineHeight: 1.55 }}>A feature mention must be 100% true and verified live, or the post is Roadmap and the tone matches the state.</p>
      <Badge bg={ink} label="● Live — verified" feature="Skill Training" note="Verified live 2026-12-20, link to the feature, honest limits stated. Try it live →" />
      <Badge bg="#c6530a" label="◐ Building — in development" feature="Employer Badge" note="Status, current screenshots, what is left." />
      <Badge bg="#68766d" label="○ Planning — not built yet" feature="Availability Switch" note="We are planning this. Mock + current spec in the post — what do you think?" />
      <Badge bg="#68766d" label="○ Idea — not built yet" feature="New Feature Idea" note="Plan + mock + spec + feedback ask. Never written as usable." />
    </div>
  );
}

const categories = [
  { tag: 'FOR SEEKERS', bg: sage, title: 'Payoff First', layout: 'Hero → Top Shares → Do This Today → Steps → Sources → Go Deeper', rules: ['Income / health payoff up front', 'Free sources first, seekers free forever', 'Feature status verified live'] },
  { tag: 'FOR TALENT HUNTERS', bg: fire, title: 'Need, Pay, Process', layout: 'Hero → Top Shares → Cost → Fix → Need CTA → Sources', rules: ['Real pay and whole process up front, with proof', '48-hour reply rule', 'No mystery pay, no ghosting'] },
  { tag: 'HIRING, FIXED', bg: '#7a4a21', title: 'Both Sides', layout: 'Problem → Hard Gates → Fit Score → Decision → Sources', rules: ['Seeker and Talent Hunter view in one post', 'Canon gates exact: Pay, Remote, Contract Shape, Work Authorization, Availability'] },
  { tag: 'BUILDING JOBHUNTER07', bg: ink, title: 'Honest Numbers', layout: 'Scorecard → Commits → Lessons → Do / Don’t → Ask For Advice', rules: ['Real data, zeros included', 'First person, my words', 'Lessons a reader can apply today'] },
  { tag: 'ROADMAP', bg: '#1464d2', title: 'State + Feedback', layout: 'Status Badge → Mock / Screenshots → Spec → What’s Left → Feedback Ask', rules: ['Idea / Planning / Building tone matches state', 'Mocks for UI, current specs in the post', 'Never claim live'] },
  { tag: 'RELEASE NOTES', bg: '#68766d', title: 'What Changed', layout: 'Version → Changes → Screenshots → Try It → Known Limits', rules: ['Live verified only', 'Footer version links here', 'Known limits stated plainly'] },
];

function CategoryCard({ c }: { c: (typeof categories)[number] }) {
  return (
    <article style={{ borderRadius: 16, padding: 16, background: '#fff', border: `1px solid ${line}` }}>
      <span style={{ background: c.bg, color: '#fff', borderRadius: 999, padding: '3px 9px', fontSize: 11, fontWeight: 800 }}>{c.tag}</span>
      <h3 style={{ ...serif, fontSize: 22, margin: '8px 0' }}>{c.title}</h3>
      <div style={{ background: '#eef6ec', borderRadius: 10, padding: 10, fontSize: 13 }}>{c.layout}</div>
      <ul style={{ lineHeight: 1.5 }}>{c.rules.map((r) => <li key={r}>{r}</li>)}</ul>
    </article>
  );
}

function CategoryDesigns() {
  return (
    <div style={wrap}>
      <p style={kicker}>RULE LAYER 2 · CATEGORY</p>
      <h1 style={{ ...serif, fontSize: 30 }}>Each Category, Its Own Layout And Rules</h1>
      <p style={{ lineHeight: 1.55 }}>Global rules always apply. Category rules add the layout and proof each audience needs. For AI Agents is MCP-only and never a public post.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 12 }}>
        {categories.map((c) => <CategoryCard key={c.tag} c={c} />)}
      </div>
    </div>
  );
}

function oneCategory(i: number) {
  return function CategoryStory() {
    return (
      <div style={wrap}>
        <p style={kicker}>RULE LAYER 2 · CATEGORY</p>
        <CategoryCard c={categories[i]} />
        <p style={{ lineHeight: 1.55 }}>Inherits the Global Post Design: top + bottom shares, unique hero, payoff up front, feature status, Do This Today, Sources &amp; Credit, Go Deeper, feedback.</p>
      </div>
    );
  };
}

function PerPostRules() {
  const layers = [
    { bg: ink, title: '1 · Global Rules', items: ['First person, my words', 'Proof + original source URLs', 'Sources & Credit + Go Deeper', 'Feature truth, honest numbers', 'Actionable, everything visual', 'Top + bottom social shares'] },
    { bg: sage, title: '2 · Category Rules', items: ['Seekers: pay / health payoff', 'Talent Hunters: Need / process proof', 'Hiring, Fixed: both sides', 'Building: commits + numbers', 'Roadmap: state tone + feedback', 'Release Notes: changes + limits'] },
    { bg: fire, title: '3 · Per-Post Rules', items: ['Keyword + one clear angle', 'Sources collected before drafting', 'Feature state verified for this post', 'Unique hero and inline images', 'Series position and next link', 'Held / parked notes honoured'] },
  ];
  return (
    <div style={wrap}>
      <p style={kicker}>RULE LAYERS</p>
      <h1 style={{ ...serif, fontSize: 30 }}>Global → Category → Per-Post</h1>
      <p style={{ lineHeight: 1.55 }}>Every post inherits global rules, then its category layout and rules, then its own per-post contract. A lower layer never overrides a higher one.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
        {layers.map((l) => (
          <section key={l.title} style={{ background: l.bg, color: '#fff', borderRadius: 14, padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>{l.title}</h3>
            <ul style={{ lineHeight: 1.5 }}>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}

const meta = { title: 'Blog/Post Standard', component: GlobalPostDesign, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof GlobalPostDesign>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GlobalPost: Story = { name: 'Global Post Design', render: () => <GlobalPostDesign /> };
export const Categories: Story = { name: 'Category Designs', render: () => <CategoryDesigns /> };
export const ForSeekers: Story = { render: oneCategory(0) };
export const ForTalentHunters: Story = { render: oneCategory(1) };
export const HiringFixed: Story = { render: oneCategory(2) };
export const BuildingJobHunter07: Story = { render: oneCategory(3) };
export const Roadmap: Story = { render: oneCategory(4) };
export const ReleaseNotes: Story = { render: oneCategory(5) };
export const PerPost: Story = { name: 'Per-Post Rules', render: () => <PerPostRules /> };
export const Sources: Story = { name: 'Sources And Go Deeper', render: () => <SourcesAndGoDeeper /> };
export const FeatureStatus: Story = { name: 'Feature Status Badges', render: () => <FeatureStatusBadges /> };
export const Standard: Story = { render: () => <GlobalPostDesign /> };
