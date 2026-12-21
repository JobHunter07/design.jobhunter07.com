import React from 'react';
import './post-page.css';

// Blog > Post Page — chosen Sage Header design (Brian, Dec 21 2026).
// options.md holds desktop mocks only; device variants live here in Storybook.
export const categories = [
  ['Hiring, Fixed', '7'], ['For Seekers', '1'], ['For Talent Hunters', '3'],
  ['For AI Agents', 'MCP only'], ['Release Notes', '1'], ['Roadmap', '0'],
  ['Building JobHunter07', '28'],
] as const;
const nav = ['Latest','For Seekers','Talent Hunters','AI Agents','The Book','Building In Public','Forum','Live Chat','About'];
const brands: [string,string,string][] = [
  ['LinkedIn','in','#0a66c2'],['X','X','#111'],['Facebook','f','#1877f2'],
  ['WhatsApp','✆','#25a35a'],['Bluesky','🦋','#1185fe'],['Email','✉','#C75109'],['Copy Link','🔗','#446B54'],
];
export function BrandRow({ selected = 'LinkedIn' }: { selected?: string }) {
  return <div className="bpp-share-row">{brands.map(([name,glyph,bg]) =>
    <button key={name} aria-label={`Share on ${name}`} title={name}
      className={`bpp-brand${name===selected?' sel':''}`} style={{background:bg}}>{glyph}</button>)}</div>;
}
export function Header({ progress = 18 }: { progress?: number }) {
  return <header className="bpp-header">
    <div className="bpp-header-row">
      <div className="bpp-logo" aria-hidden>🧭</div>
      <div style={{marginRight:'auto'}}><strong className="bpp-serif" style={{fontSize:24}}>JobHunter07</strong>
        <div className="bpp-kicker">Blog.JobHunter07.com</div></div>
      <a className="bpp-btn outline" href="#bounty">Set The Bounty</a>
      <a className="bpp-btn orange" href="#hunt">Start Hunting</a>
    </div>
    <nav className="bpp-nav" aria-label="Blog">{nav.map(n=><a key={n} href="#">{n}</a>)}</nav>
    <div className="bpp-progress" style={{width:`${progress}%`}} aria-hidden />
  </header>;
}
export function TitleCard() {
  return <section className="bpp-card">
    <p className="bpp-meta">Blog › Building JobHunter07</p>
    <p className="bpp-kicker">Building JobHunter07</p>
    <h1 className="bpp-serif" style={{fontSize:44,lineHeight:1.05,margin:'8px 0'}}>Astro + MDX Blog Stack</h1>
    <p style={{fontSize:18}}>The Astro MDX blog stack behind this site: content collections, four visual components, a prebuild gate, and a Pages deploy you can finish this afternoon.</p>
    <p className="bpp-meta">Brian Davis · Dec 20, 2026 · 8 min read · Updated Dec 20, 2026</p>
    <ShareEntry /><TagChips />
  </section>;
}
export function ShareEntry() {
  return <div className="bpp-share-row" style={{margin:'16px 0'}}>
    <button className="bpp-btn">↗ Share this post</button>
    <span className="bpp-chip">👁 142 readers</span></div>;
}
export function TagChips() {
  return <div>{['astro','mdx','static-site','cloudflare-pages','building-jobhunter07','ai-tooling'].map(t=>
    <a key={t} className="bpp-chip" href={`#tag-${t}`}>#{t}</a>)}</div>;
}
export function Hero() {
  return <figure style={{margin:'0 0 20px'}}><div className="bpp-hero">
    <p className="bpp-kicker" style={{color:'#ffd9bd'}}>JobHunter07</p>
    <div className="bpp-serif" style={{fontSize:42}}>Astro + MDX<br/>Blog Stack</div></div>
    <figcaption className="bpp-meta" style={{textAlign:'center',marginTop:8}}>Stacked content blocks assembling into a finished page above a build line with a gate</figcaption></figure>;
}
export function PlacementCard({ variant = 'card' }: { variant?: string }) {
  return <aside className="bpp-card" data-variant={variant}>
    <p className="bpp-kicker">House · Referral — We Both Get Tokens</p>
    <h3 className="bpp-serif" style={{fontSize:28}}>Tales From Muse: A Blog, A Book And A Community</h3>
    <p>I asked for a blog. Tom helped ship the blog, the free web book, comments, a forum, live chat and Slack — then kept improving it daily.</p>
    <div className="bpp-share-row"><a className="bpp-btn orange" href="#muse">See How To Redeem →</a>
      <span className="bpp-chip">Code <strong>5ODPY6</strong> <button aria-label="Copy code">Copy</button></span></div>
  </aside>;
}
export function BodyComponents() {
  return <section className="bpp-card">
    <div className="bpp-pale"><span className="bpp-chip">● Live — verified</span> <strong>JobHunter07 Blog On Astro + MDX</strong> <span className="bpp-meta">Verified Dec 20, 2026</span> <a href="https://blog.jobhunter07.com">blog.jobhunter07.com ↗</a></div>
    <p>An Astro MDX blog is the cheapest publishing stack I have run. One Markdown file per post, components that make every post look designed, a build that fails before a broken page ships, and a hosting bill of zero on Cloudflare Pages.</p>
    <h2 className="bpp-serif">Why Files Beat Database Rows</h2>
    <p>A post is a text file. You can review a change in a diff, revert it with git, search every post with grep, and move the whole blog to another host without an export tool.</p>
    <div className="bpp-pale"><h3 className="bpp-serif">Same Blog, Fewer Systems That Can Fail On A Sunday</h3>
      <div className="bpp-compare"><div className="bpp-card"><strong>✕ Old CMS</strong><ul><li>Posts stored as database rows</li><li>Plugin updates and security patches</li><li>Theme wrestling for every layout</li></ul></div>
      <div className="bpp-card"><strong>✓ Astro + MDX Files</strong><ul><li>One MDX file per post, in git</li><li>Five runtime dependencies, no plugins</li><li>Static HTML ships to any host</li></ul></div></div></div>
    <pre className="bpp-code">{`---\ntitle: "Astro + MDX Blog Stack"\npubDate: 2026-12-20\ndraft: false\n---`}</pre>
    <div className="bpp-stats">{[['0 ms','JS shipped to readers'],['100','Lighthouse performance'],['1','Git repo is the source'],['< 4s','Full build of the blog']].map(([n,l])=>
      <div className="bpp-stat" key={l}><div className="bpp-serif" style={{fontSize:30}}>{n}</div><div className="bpp-meta">{l}</div></div>)}</div>
    <blockquote className="bpp-quote bpp-serif">“A post is a file: diff it, revert it, search it — the stack behind this blog.”<footer className="bpp-meta">— Brian Davis, building JobHunter07</footer></blockquote>
    <div className="bpp-pale"><h3 className="bpp-serif">Key Takeaways</h3><ul><li>✓ A post is a file: diff it, revert it, search it.</li><li>✓ Four parts: Astro, MDX, a typed collection, and a prebuild gate.</li><li>✓ Fetch the live URL after every deploy; a green build is not a live check.</li></ul></div>
    <DoThisToday />
    <div style={{background:'#446B54',color:'#fff',borderRadius:20,padding:24}}>
      <p className="bpp-kicker" style={{color:'#ffd9bd'}}>For Talent Hunters</p>
      <h3 className="bpp-serif" style={{fontSize:30,margin:'6px 0'}}>Ready To Hunt Without Noise?</h3>
      <p>Post a Need with real pay and the whole interview process up front. Your first week is truly free.</p>
      <a className="bpp-btn orange" href="#bounty">Start Your Free Week</a></div>
  </section>;
}
export function DoThisToday() {
  return <div className="bpp-pale"><h3 className="bpp-serif">Do This Today</h3><ol>
    <li>Scaffold the site with <code>npm create astro@latest</code> and add the MDX, sitemap, and RSS integrations.</li>
    <li>Write the content collection schema with description length, category, and a draft flag that defaults to true.</li>
    <li>Add one check today — the link check — and wire it into <code>prebuild</code>.</li></ol></div>;
}
export function SourcesGoDeeperFaq() {
  return <section className="bpp-card">
    <h2 className="bpp-serif">Sources &amp; Credit</h2>
    <ol><li>Astro team, Content Collections guide — backs the typed frontmatter schema. Accessed Dec 20, 2026.</li>
    <li>Astro team, MDX integration guide — backs using components inside Markdown posts.</li>
    <li>MDX project, mdxjs.com — the MDX format&apos;s own home.</li>
    <li>Cloudflare, Pages platform limits — backs the free-hosting limits context.</li></ol>
    <div className="bpp-pale"><strong>Our data:</strong> JobHunter07 — this blog&apos;s own repo and live site as of Dec 20, 2026.</div>
    <h2 className="bpp-serif">Go Deeper</h2>
    <p><a href="https://docs.astro.build">Astro documentation ↗</a><br/><span className="bpp-meta">Start with content collections; it is the piece that makes a file-based blog safe to grow.</span></p>
    <p><a href="https://mdxjs.com">MDX documentation ↗</a><br/><span className="bpp-meta">The format reference for components inside Markdown.</span></p>
    <h2 className="bpp-serif">Frequently Asked Questions</h2>
    <details open><summary><strong>Is an Astro MDX blog faster than a WordPress site?</strong></summary>
      <p>Usually yes, because Astro ships plain HTML with almost no JavaScript.</p></details>
    <details><summary><strong>Do I need a CMS with Astro?</strong></summary><p>No — files in git are the source of truth.</p></details>
    <details><summary><strong>How do I keep drafts off the live site?</strong></summary><p>The draft flag defaults to true and the build gate checks it.</p></details>
  </section>;
}
export function ReaderCard() {
  return <section className="bpp-card" aria-label="Reader feedback">
    <p className="bpp-kicker">Reader Feedback</p>
    <div style={{display:'flex',justifyContent:'space-between',gap:16,flexWrap:'wrap'}}>
      <h2 className="bpp-serif" style={{margin:0}}>Was This Worth Your Hunt?</h2>
      <span className="bpp-chip">👁 <strong>142</strong> hunters read this</span></div>
    <p>Your rating steers what comes next — winners get sequels, losers get reworked.</p>
    <div className="bpp-compare">
      <div className="bpp-pale"><div className="bpp-kicker">Rate This Post</div>
        <div style={{fontSize:28,color:'#d99a16'}} aria-label="Rated 4.6 of 5">★★★★☆</div>
        <strong>4.6</strong> <span className="bpp-meta">average · 38 ratings</span></div>
      <div className="bpp-pale"><div className="bpp-kicker">Did It Help Your Hunt?</div>
        <button className="bpp-chip">👍 31</button><button className="bpp-chip">👎 2</button></div>
    </div>
    <div className="bpp-pale"><span className="bpp-kicker" style={{marginRight:14}}>Share It</span><BrandRow /></div>
    <p style={{color:'#C75109',fontWeight:700}}>Shared — thanks for passing it on.</p>
  </section>;
}
export function Comments() {
  return <section className="bpp-card"><h2 className="bpp-serif">Join The Conversation</h2>
    <p className="bpp-meta">Real talk from seekers and Talent Hunters. Be direct, be kind, no spam — comments are moderated.</p>
    <p><strong>Maya R.</strong> <span className="bpp-meta">· Dec 20, 2026</span><br/>The draft-defaults-to-true tip saved me from shipping a half-written post.</p>
    <input className="bpp-input" placeholder="Your name" aria-label="Your name" />
    <input className="bpp-input" placeholder="Email (optional, never shown)" aria-label="Email" />
    <textarea className="bpp-input" placeholder="Add a comment…" aria-label="Comment" rows={3} />
    <button className="bpp-btn">Post Comment</button></section>;
}
export function RelatedPosts() {
  const posts = ['Cloudflare Workers + D1 For Indie SaaS','Harness Checks: The Done Line AI Can’t Fake','Lever Levels: How Much Autonomy To Give Your AI'];
  return <section><p className="bpp-kicker">Keep Hunting</p><h2 className="bpp-serif">Related Posts</h2>
    <div className="bpp-related">{posts.map(p=><article className="bpp-card" key={p}>
      <div className="bpp-hero" style={{minHeight:110,padding:18}}><span className="bpp-serif">{p}</span></div>
      <p className="bpp-kicker">Building JobHunter07</p><h3 className="bpp-serif">{p}</h3>
      <p className="bpp-meta">Brian Davis · Dec 20, 2026 · 8 min read</p><a href="#">Read The Post →</a></article>)}</div></section>;
}
const Side = ({title,children}:{title:string;children:React.ReactNode}) =>
  <section className="bpp-card bpp-side"><h3 className="bpp-serif">{title}</h3>{children}</section>;
export function SidebarSupporter(){return <Side title="Fuel The Hunt"><p className="bpp-kicker">$7 Supporter</p>
  <p>Seekers stay free forever. Supporters keep the hunt running.</p><a className="bpp-btn orange" href="#support">Become A Supporter</a></Side>;}
export function SidebarToc(){return <Side title="On This Trail"><ul>
  {['Why Files Beat Database Rows','How MDX Keeps Components Close','Sources & Credit','Go Deeper'].map(h=><li key={h}><a href="#">{h}</a></li>)}</ul></Side>;}
export function SidebarAuthor(){return <Side title="Brian Davis"><p>Senior .NET developer, author of <em>The Employment Collapse</em>, builder of JobHunter07 after his own long job hunts.</p>
  <a href="#about">More About Brian →</a></Side>;}
export function SidebarStopApplying(){return <section className="bpp-card" style={{background:'#234534',color:'#fff'}}>
  <h3 className="bpp-serif" style={{fontSize:26}}>Stop Applying Into The Void</h3>
  <p>Build one Work Profile. Hunt only roles that clear your gates. Free forever for seekers.</p>
  <a className="bpp-btn orange" href="#hunt">Start Hunting Free</a>
  <p>Hiring? Post a Need with real pay and the full process up front.</p>
  <a className="bpp-btn outline" href="#bounty">Set The Bounty</a></section>;}
export function SidebarCategories(){return <Side title="Categories"><ul>
  {categories.map(([c,n])=><li key={c}><a href="#">{c}</a><span className="bpp-chip">{n}</span></li>)}</ul></Side>;}
export function SidebarLatest(){return <Side title="Latest Posts"><ul>
  {['Building In Public: Sunday, December 20, 2026','AI Development Cost Only Pays With Skilled Humans','AI Business Context: The Knowledge AI Doesn’t Have'].map(p=>
  <li key={p}><a href="#">{p}</a></li>)}</ul></Side>;}
export function SidebarConversation(){return <Side title="Keep The Conversation Going"><ul>
  <li><a href="#forum">Forum — start a topic</a></li><li><a href="#chat">Live Chat — The Trailhead</a></li>
  <li><a href="#rss">RSS Feed</a></li></ul></Side>;}
export function SidebarBook(){return <Side title="The Book"><p><em>The Employment Collapse</em> — why hiring broke, and the blueprint for fixing it.</p>
  <a className="bpp-btn outline" href="#book">Download The PDF</a></Side>;}
export function SidebarSlack(){return <Side title="Join The Slack"><p>Swap build notes with seekers, Talent Hunters, and builders shipping in public.</p>
  <a className="bpp-btn" href="#slack">Join The Community</a></Side>;}
export function SidebarSponsor(){return <Side title="Sponsor"><p className="bpp-kicker">Founder Special</p>
  <p>Put your name on the hunt for $10/mo while we build in public.</p><a className="bpp-btn outline" href="#sponsor">Sponsor JobHunter07</a></Side>;}
export function Sidebar(){return <aside className="bpp-sidebar" aria-label="Post sidebar" tabIndex={0}>
  <SidebarSupporter/><SidebarToc/><SidebarAuthor/><SidebarStopApplying/><SidebarCategories/>
  <SidebarLatest/><SidebarConversation/><SidebarBook/><SidebarSlack/><SidebarSponsor/></aside>;}
export function Footer(){return <footer className="bpp-footer"><div className="bpp-footer-grid">
  <div><strong className="bpp-serif" style={{fontSize:22}}>JobHunter07</strong>
    <p className="bpp-meta">Hiring is broken. We write the fix — one-and-done matching, honest pay, and the full process up front.</p></div>
  <div><strong>Read</strong><ul>{categories.map(([c])=><li key={c}><a href="#">{c}</a></li>)}
    <li><a href="#book">The Book (PDF)</a></li><li><a href="#bip">Building In Public</a></li><li><a href="#rss">RSS Feed</a></li></ul></div>
  <div><strong>Product</strong><ul><li><a href="#bounty">Set The Bounty</a></li><li><a href="#hunt">Start Hunting</a></li><li><a href="#plans">Plans</a></li></ul></div>
  <div><strong>Community</strong><ul><li><a href="#forum">Forum</a></li><li><a href="#chat">Live Chat</a></li>
    <li><a href="#slack">Join The Slack</a></li><li><a href="#sponsor">Sponsor</a></li><li><a href="#muse">Muse Invite</a></li>
    <li><a href="#disclosure">Disclosure</a></li><li><a href="#privacy">Privacy Policy</a></li></ul></div></div>
  <p className="bpp-meta" style={{maxWidth:1320,margin:'20px auto 0'}}>© 2026 JobHunter07. Either side hunts. Neither is prey. · Blog v1.4 · Build 2026.12.20 · <a href="#releases">Release Notes</a> · <a href="#sitemap">Sitemap</a> · <a href="#llms">llms.txt</a></p></footer>;}
export function ShareSheet(){return <div className="bpp-sheet-wrap" role="dialog" aria-modal="true" aria-label="Share this post">
  <div className="bpp-sheet"><div className="bpp-sheet-head"><strong className="bpp-serif" style={{fontSize:24}}>Share this post</strong>
    <button aria-label="Close" style={{background:'none',border:0,color:'#fff',fontSize:22}}>✕</button></div>
  <div className="bpp-sheet-body">
    <div className="bpp-pale"><p>“A post is a file: diff it, revert it, search it — the stack behind this blog.”</p>
      <button style={{color:'#C75109',background:'none',border:0,fontWeight:700}}>↻ Another hook</button></div>
    <BrandRow />
    <button className="bpp-btn orange" style={{width:'100%',justifyContent:'center',marginTop:18}}>⧉ Copy hook + Open LinkedIn</button>
  </div></div></div>;}
export function PostPage({ shareOpen = false }: { shareOpen?: boolean }) {
  return <div className="bpp"><Header />
    <div className="bpp-wrap"><div className="bpp-grid">
      <main>
        <TitleCard /><Hero /><PlacementCard /><BodyComponents />
        <PlacementCard variant="end" /><SourcesGoDeeperFaq /><ReaderCard />
        <Comments /><RelatedPosts />
      </main>
      <Sidebar />
    </div></div>
    <Footer />{shareOpen && <ShareSheet />}</div>;
}
export default PostPage;
