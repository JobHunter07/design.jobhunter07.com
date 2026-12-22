import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { BlogV2Root, InteractiveIndexMainPost, MuseCompassPortal, StaticHeroGenerator, StaticThreeHero } from '../../components/blog-v2';
import { device } from './viewports';

/* Brian, Dec 21 2026: "static for heros, one interactive for main post on
   index make it interesting we are not your avg blog" + "we want it rocking
   never seen before" + "can you put thus in story book?"
   Decision recorded in blog openspec blog-redesign-v2 options2.md Option 19. */
const meta = { title: 'v2 Blog/Three.js', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const wrap = (node: React.ReactNode) => (
  <BlogV2Root><div className="bv2-wrap" style={{ paddingTop: 24, paddingBottom: 24 }}>{node}</div></BlogV2Root>
);

export const StaticCompass: Story = {
  name: 'Static Hero — Compass Trail',
  ...device('desktop1440'),
  render: () => wrap(<StaticThreeHero variant="compass" />),
};
export const StaticGates: Story = {
  name: 'Static Hero — Five Gates',
  ...device('desktop1440'),
  render: () => wrap(<StaticThreeHero variant="gates" />),
};
export const InteractiveTrail: Story = {
  name: 'Interactive Index Main Post — A Trail Journey',
  ...device('desktop1440'),
  render: () => <BlogV2Root><InteractiveIndexMainPost variant="trail" /></BlogV2Root>,
};
export const InteractivePortal: Story = {
  name: 'Interactive Index Main Post — B Compass Portal',
  ...device('desktop1440'),
  render: () => <BlogV2Root><InteractiveIndexMainPost variant="portal" /></BlogV2Root>,
};
export const InteractiveTrailIpad: Story = {
  name: 'Interactive Index Main Post — A Trail Journey iPad',
  ...device('ipad1180'),
  render: () => <BlogV2Root><InteractiveIndexMainPost variant="trail" /></BlogV2Root>,
};
export const StaticFallback: Story = {
  name: 'Interactive Index Main Post — Static Fallback (Reduced Motion)',
  ...device('desktop1440'),
  render: () => <BlogV2Root><InteractiveIndexMainPost variant="trail" forceStatic /></BlogV2Root>,
};

export const StaticHeroGeneratorStory: Story = {
  name: 'Static Hero Generator — Category Samples',
  ...device('desktop1440'),
  render: () => wrap(<StaticHeroGenerator />),
};

export const MusePortal: Story = {
  name: 'Muse Compass Portal — Clickable',
  ...device('desktop1440'),
  render: () => wrap(<MuseCompassPortal />),
};
export const MusePortalIpad: Story = {
  name: 'Muse Compass Portal — iPad',
  ...device('ipad1180'),
  render: () => wrap(<MuseCompassPortal />),
};
export const MusePortalPhone: Story = {
  name: 'Muse Compass Portal — Phone',
  ...device('phone390'),
  render: () => wrap(<MuseCompassPortal />),
};
export const MusePortalStatic: Story = {
  name: 'Muse Compass Portal — Static Fallback (Reduced Motion)',
  ...device('desktop1440'),
  render: () => wrap(<MuseCompassPortal forceStatic />),
};
