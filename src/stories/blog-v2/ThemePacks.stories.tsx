import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { BlogInPack, PackTokenTable } from '../../components/themes';
import { device } from './viewports';

// Blog theme packs (Phase 1 mock, Brian Dec 22 2026): four self-contained
// packs, SAME Home + Post layout/content — only pack tokens change.
// Each pack lives in the Blog repo at src/themes/<pack-id>/.
const meta = {
  title: 'v2 Blog/Theme Packs',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Four Blog theme packs over the identical blog-v2 Home/Post components: Sage Editorial (current v2 feel), Navy Lime (Option 13 disciplined to AA), Dark Slate, High Contrast Trail. Token swap only — zero component edits. Adding a theme = drop in a new pack folder in the Blog repo.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

// Home — Desktop
export const HomeSageEditorial: Story = { name: 'Home — Sage Editorial', ...device('desktop1440'), render: () => <BlogInPack packId="sage-editorial" /> };
export const HomeNavyLime: Story = { name: 'Home — Navy Lime', ...device('desktop1440'), render: () => <BlogInPack packId="navy-lime" /> };
export const HomeDarkSlate: Story = { name: 'Home — Dark Slate', ...device('desktop1440'), render: () => <BlogInPack packId="dark-slate" /> };
export const HomeHighContrastTrail: Story = { name: 'Home — High Contrast Trail', ...device('desktop1440'), render: () => <BlogInPack packId="high-contrast-trail" /> };

// Home — iPad
export const HomeSageEditorialIPad: Story = { name: 'Home — Sage Editorial iPad', ...device('ipad1180'), render: () => <BlogInPack packId="sage-editorial" /> };
export const HomeNavyLimeIPad: Story = { name: 'Home — Navy Lime iPad', ...device('ipad1180'), render: () => <BlogInPack packId="navy-lime" /> };
export const HomeDarkSlateIPad: Story = { name: 'Home — Dark Slate iPad', ...device('ipad1180'), render: () => <BlogInPack packId="dark-slate" /> };
export const HomeHighContrastTrailIPad: Story = { name: 'Home — High Contrast Trail iPad', ...device('ipad1180'), render: () => <BlogInPack packId="high-contrast-trail" /> };

// Home — Phone
export const HomeSageEditorialPhone: Story = { name: 'Home — Sage Editorial Phone', ...device('phone390'), render: () => <BlogInPack packId="sage-editorial" /> };
export const HomeNavyLimePhone: Story = { name: 'Home — Navy Lime Phone', ...device('phone390'), render: () => <BlogInPack packId="navy-lime" /> };
export const HomeDarkSlatePhone: Story = { name: 'Home — Dark Slate Phone', ...device('phone390'), render: () => <BlogInPack packId="dark-slate" /> };
export const HomeHighContrastTrailPhone: Story = { name: 'Home — High Contrast Trail Phone', ...device('phone390'), render: () => <BlogInPack packId="high-contrast-trail" /> };

// Post — Desktop (same post, four packs)
export const PostSageEditorial: Story = { name: 'Post — Sage Editorial', ...device('desktop1440'), render: () => <BlogInPack packId="sage-editorial" page="post" /> };
export const PostNavyLime: Story = { name: 'Post — Navy Lime', ...device('desktop1440'), render: () => <BlogInPack packId="navy-lime" page="post" /> };
export const PostDarkSlate: Story = { name: 'Post — Dark Slate', ...device('desktop1440'), render: () => <BlogInPack packId="dark-slate" page="post" /> };
export const PostHighContrastTrail: Story = { name: 'Post — High Contrast Trail', ...device('desktop1440'), render: () => <BlogInPack packId="high-contrast-trail" page="post" /> };

// Token table + computed contrast ratios
export const TokenTable: Story = {
  name: 'Pack Token Table And Contrast',
  ...device('desktop1440'),
  render: () => <PackTokenTable />,
};
