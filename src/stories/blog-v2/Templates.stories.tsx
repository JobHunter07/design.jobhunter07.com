import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import {
  BodyCard, FeaturedCards, IndexTemplate, PostTemplate, ProofStrip,
  ReaderCard, RelatedPosts, Sidebar, TitleCard,
} from '../../components/blog-v2';
import { device } from './viewports';

const meta = { title: 'v2 Blog/Templates', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Post: Story = {
  ...device('desktop1440'),
  render: () => (
    <PostTemplate sidebar={<Sidebar />}>
      <TitleCard /><BodyCard /><ReaderCard /><RelatedPosts />
    </PostTemplate>
  ),
};
export const PostIPad: Story = { ...Post, ...device('ipad834'), name: 'Post iPad' };
export const PostPhone: Story = { ...Post, ...device('phone390'), name: 'Post Phone' };
export const Index: Story = {
  ...device('desktop1440'),
  render: () => (
    <IndexTemplate>
      <section style={{ padding: '40px 0 8px' }}>
        <h1 style={{ fontSize: 48 }}>Latest</h1>
      </section>
      <ProofStrip /><FeaturedCards />
    </IndexTemplate>
  ),
};
export const IndexPhone: Story = { ...Index, ...device('phone390'), name: 'Index Phone' };
