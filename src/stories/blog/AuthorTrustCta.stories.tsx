import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { AuthorTrustCtaEnd, AuthorTrustCtaSlim } from '../../components/clarity-dec22/AuthorTrustCta';
import { device } from '../blog-v2/viewports';

// Clarity Dec 22 #5: blog-to-product bridge. End-of-post on every post,
// slim variant for mid-post placement. Mobile is a Storybook variant.
const meta = { title: 'Blog/Author Trust CTA', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const EndOfPost: Story = { name: 'End Of Post', render: () => <AuthorTrustCtaEnd /> };
export const MidPostSlim: Story = { name: 'Mid Post Slim', render: () => <AuthorTrustCtaSlim /> };
export const EndOfPostPhone: Story = {
  name: 'End Of Post Phone 390',
  ...device('phone390'),
  render: () => <div style={{ padding: 16 }}><AuthorTrustCtaEnd /></div>,
};
export const MidPostSlimPhone: Story = {
  name: 'Mid Post Slim Phone 390',
  ...device('phone390'),
  render: () => <div style={{ padding: 16 }}><AuthorTrustCtaSlim /></div>,
};
