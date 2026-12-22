import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import {
  AudienceCard, BlogV2Root, CategoryRow, NewsletterForm, PostCard,
  PROOF_ITEMS, ProofItem, ShareEntry, StatRow, TocRow,
} from '../../components/blog-v2';

const meta = { title: 'v2 Blog/Molecules', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const wrap = (node: React.ReactNode) => (
  <BlogV2Root><div style={{ padding: 32, display: 'grid', gap: 20, maxWidth: 900 }}>{node}</div></BlogV2Root>
);

export const ProofStripItems: Story = {
  render: () => wrap(
    <div className="bv2-proof">{PROOF_ITEMS.map((i) => <ProofItem key={i.text} {...i} />)}</div>,
  ),
};
export const PostCards: Story = {
  render: () => wrap(
    <div className="bv2-related">
      <PostCard pill="For Seekers" art="bv2-post-art-sage" title="Why Job Hunting Is Broken — And How We Fix It" summary="Here's what's broken — and what needs to change." />
      <PostCard pill="Building In Public" tone="sage" title="Building In Public: Monday, December 21, 2026" />
      <PostCard pill="For Talent Hunters" art="bv2-post-art-cta" title="Employers' Groundhog Day: Reposting The Same Job Every 90 Days" />
    </div>,
  ),
};
export const Rows: Story = {
  render: () => wrap(
    <div className="bv2-card">
      <TocRow label="1. The Ghost Job Epidemic" active />
      <TocRow label="2. The Cost of Application Churn" />
      <CategoryRow name="For Seekers" />
      <CategoryRow name="Building In Public" />
    </div>,
  ),
};
export const ShareAndStats: Story = { render: () => wrap(<><ShareEntry /><StatRow /></>) };
export const Newsletter: Story = {
  render: () => wrap(
    <div className="bv2-card bv2-newsletter">
      <h2 style={{ fontSize: 28 }}>Get The Trail Report</h2>
      <NewsletterForm />
    </div>,
  ),
};
export const Audience: Story = {
  render: () => wrap(
    <div className="bv2-audience">
      <AudienceCard icon="groups" title="Seekers" text="Get honest advice, proven strategies, and tools to land the right job." cta="Start reading" />
      <AudienceCard icon="apartment" title="Talent Hunters" text="Find better candidates and modern hiring solutions." cta="Learn more" />
    </div>,
  ),
};
