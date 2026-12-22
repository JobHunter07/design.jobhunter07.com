import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import {
  AudienceCards, BlogV2Root, BodyCard, CommunityBand, FeaturedCards,
  Footer, FooterInline, Header, Hero, ProofStrip, ReaderCard,
  RelatedPosts, Sidebar, TitleCard,
} from '../../components/blog-v2';
import { device } from './viewports';

const meta = { title: 'v2 Blog/Organisms', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const wrap = (node: React.ReactNode) => (
  <BlogV2Root><div className="bv2-wrap" style={{ paddingTop: 24, paddingBottom: 24 }}>{node}</div></BlogV2Root>
);

export const HeaderStory: Story = { name: 'Header', ...device('desktop1440'), render: () => <BlogV2Root><Header progress={36} /></BlogV2Root> };
export const HeroStory: Story = { name: 'Hero', ...device('desktop1440'), render: () => wrap(<Hero />) };
export const ProofStripStory: Story = { name: 'Proof Strip', render: () => wrap(<ProofStrip />) };
export const FeaturedStory: Story = { name: 'Featured Cards', render: () => wrap(<FeaturedCards />) };
export const AudienceStory: Story = { name: 'Audience Cards', render: () => wrap(<AudienceCards />) };
export const CommunityStory: Story = { name: 'Community Band', render: () => wrap(<CommunityBand />) };
export const TitleCardStory: Story = { name: 'Title Card', render: () => wrap(<TitleCard />) };
export const BodyStory: Story = { name: 'Body Card', render: () => wrap(<BodyCard />) };
export const ReaderStory: Story = { name: 'Reader Card', render: () => wrap(<ReaderCard />) };
export const RelatedStory: Story = { name: 'Related Posts', render: () => wrap(<RelatedPosts />) };
export const SidebarStory: Story = { name: 'Sidebar Boxes', render: () => wrap(<div style={{ maxWidth: 340 }}><Sidebar /></div>) };
export const FooterStory: Story = { name: 'Footer Option 8', ...device('desktop1440'), render: () => <BlogV2Root><Footer /></BlogV2Root> };
export const FooterInlineStory: Story = { name: 'Footer Option 11 Inline', render: () => <BlogV2Root><FooterInline /></BlogV2Root> };
