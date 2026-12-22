import React from 'react';
import { BlogV2Root, CompassMark } from './atoms';
import { PostCard } from './molecules';
import {
  AudienceCards, BodyCard, CommunityBand, FeaturedCards, Footer, Header,
  Hero, ProofStrip, ReaderCard, RelatedPosts, Sidebar, TitleCard,
} from './organisms';

/** Template: article + sidebar. */
export function PostTemplate({ children, sidebar }: { children: React.ReactNode; sidebar: React.ReactNode }) {
  return (
    <BlogV2Root>
      <Header progress={36} />
      <main className="bv2-wrap">
        <div className="bv2-post-layout">
          <div className="bv2-article">{children}</div>
          {sidebar}
        </div>
      </main>
      <Footer />
    </BlogV2Root>
  );
}

/** Template: index (header + card grid + footer). */
export function IndexTemplate({ children }: { children: React.ReactNode }) {
  return (
    <BlogV2Root>
      <Header />
      <main className="bv2-wrap">{children}</main>
      <Footer />
    </BlogV2Root>
  );
}

/** Page: Home — Option 15 layout. */
export function HomePage() {
  return (
    <BlogV2Root>
      <Header />
      <main className="bv2-wrap">
        <Hero />
        <ProofStrip />
        <FeaturedCards />
        <AudienceCards />
        <CommunityBand />
      </main>
      <Footer />
    </BlogV2Root>
  );
}

/** Page: Post — Options 17 + 18 combined. */
export function PostPageV2() {
  return (
    <PostTemplate sidebar={<Sidebar />}>
      <TitleCard />
      <div className="bv2-hero-img" role="img" aria-label="Brass compass on a trail map at sunrise">
        <CompassMark size={84} />
      </div>
      <BodyCard />
      <ReaderCard />
      <RelatedPosts />
    </PostTemplate>
  );
}

/** Page: Index — latest posts grid. */
export function IndexPage() {
  return (
    <IndexTemplate>
      <section style={{ padding: '40px 0 8px' }}>
        <h1 style={{ fontSize: 48 }}>Latest</h1>
        <p className="bv2-meta" style={{ fontSize: 17 }}>Hiring is broken. We write the fix.</p>
      </section>
      <ProofStrip />
      <FeaturedCards />
      <section className="bv2-related" style={{ marginBottom: 8 }} aria-label="More posts">
        <PostCard pill="For Seekers" title="The 30-Day Ghosting Rule" />
        <PostCard pill="Building In Public" tone="sage" title="Building In Public: Monday, December 21, 2026" />
        <PostCard pill="For Talent Hunters" art="bv2-post-art-cta" title="Employers' Groundhog Day: Reposting The Same Job Every 90 Days" />
      </section>
    </IndexTemplate>
  );
}
