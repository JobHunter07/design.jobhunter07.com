import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import {
  Badge, BlogV2Root, Button, CategoryPill, Chip, Divider, Icon, Kicker,
  Logo, ProgressBar, TextInput, TokenSwatches, TypeScale,
} from '../../components/blog-v2';

const meta = { title: 'v2 Blog/Atoms', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const wrap = (node: React.ReactNode) => (
  <BlogV2Root><div style={{ padding: 32, display: 'grid', gap: 20 }}>{node}</div></BlogV2Root>
);

export const Tokens: Story = { render: () => wrap(<TokenSwatches />) };
export const Type: Story = { render: () => wrap(<TypeScale />) };
export const Buttons: Story = {
  render: () => wrap(
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="sage">Start Hunting</Button>
      <Button variant="cta">Explore the latest articles →</Button>
      <Button variant="outline">Set Bounty</Button>
    </div>,
  ),
};
export const ChipsAndPills: Story = {
  render: () => wrap(
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
      <Chip>Job Search</Chip><Chip>Transparency</Chip>
      <CategoryPill>For Seekers</CategoryPill>
      <CategoryPill tone="sage">Building In Public</CategoryPill>
      <Badge>Live — verified</Badge>
    </div>,
  ),
};
export const KickerAndLogo: Story = {
  render: () => wrap(<><Logo /><Kicker>The Employment Journal</Kicker></>),
};
export const InputDividerProgress: Story = {
  render: () => wrap(
    <>
      <TextInput label="Email address" placeholder="you@email.com" />
      <Divider />
      <ProgressBar value={36} />
      <div style={{ display: 'flex', gap: 14 }}>
        <Icon name="verified" /><Icon name="chart" /><Icon name="schedule" />
        <Icon name="money" /><Icon name="star" /><Icon name="search" />
      </div>
    </>,
  ),
};
