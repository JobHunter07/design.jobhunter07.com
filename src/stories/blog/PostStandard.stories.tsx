import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Blog Post Standard (Brian, Dec 20 2026) — official standard mirror of
// blog docs/post-spec.md. Mock approval pending Brian; Roadmap state
// badges added per Feature Truth Rule.
const badge = (bg: string, label: string, feature: string, note: string) => (
  <aside style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center',border:'2px solid #446b54',background:'#eef6ec',borderRadius:14,padding:'14px 18px',margin:'12px 0',fontFamily:'system-ui'}}>
    <span style={{background:bg,color:'#fff',borderRadius:999,padding:'4px 12px',fontWeight:800,fontSize:13}}>{label}</span>
    <strong>{feature}</strong><span>{note}</span>
  </aside>
);
function PostStandard() {
  return (<div style={{maxWidth:820,margin:'0 auto',padding:24,fontFamily:'system-ui',color:'#17352a',background:'#fffdf7'}}>
    <h1 style={{fontFamily:'Georgia,serif'}}>Blog Post Standard</h1>
    <h2>Feature Truth — Roadmap State Badges</h2>
    {badge('#17352a','● Live — verified','Skill Training','Verified live 2026-12-20. Try it live →')}
    {badge('#c6530a','◐ Building — in development','Employer Badge','Status + current screenshots + what is left.')}
    {badge('#68766d','○ Planning — not built yet','Availability Switch','We are planning this. Mock + spec below — what do you think?')}
    {badge('#68766d','○ Idea — not built yet','New Feature Idea','Plan + mock + spec + feedback ask. Never written as usable.')}
    <h2>Rule Layers</h2>
    <ol>
      <li><strong>Global:</strong> first-person voice, sourcing + Sources &amp; Credit, Go Deeper, feature truth, actionable, everything-visual, never-repeat, honest numbers, canon, form, pace.</li>
      <li><strong>Category:</strong> Seekers pay/health payoff; Talent Hunters Need/process proof; Hiring, Fixed both sides; Building commits/numbers; Release Notes changes + limits; Roadmap state tone; AI Agents MCP-only.</li>
      <li><strong>Per-post:</strong> keyword + angle, sources first, feature state verified, unique images, series position, held/parked notes.</li>
    </ol>
    <h2>Sources &amp; Credit / Go Deeper</h2>
    <p>Claim linked inline to original source; Sources &amp; Credit lists name/author, what it backs, URL, accessed date. Go Deeper: curated docs, research, YouTube (channel + title), tools — one-line why each.</p>
  </div>);
}
const meta = { title: 'Blog/Post Standard', component: PostStandard, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof PostStandard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Standard: Story = {};
