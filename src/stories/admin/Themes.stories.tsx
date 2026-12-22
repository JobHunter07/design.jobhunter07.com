import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import {
  AdminShell, AdminThemes, BlogExperiment, PackInventory, ResultsScorecard,
} from '../../components/themes';
import { device } from '../blog-v2/viewports';

// Admin > Themes (Phase 1 mock, Brian Dec 22 2026). Self-contained theme
// packs live in each site's own repo (e.g. Blog src/themes/<pack-id>/);
// Admin only selects the active pack / A/B split and holds no formatting.
const meta = {
  title: 'Admin/Themes',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Brian-only Admin Themes mock. Blog enabled first; Hunt/Bounty/Root/Admin/Design/Data Phase 2; Feedback (Fider) disabled — cannot inject; app.jobhunter07.com DO NOT TOUCH. Blog A/B experiment with split sliders summing to 100, ?theme= override, honest low-traffic results scorecard (~9 blog users/day), and a click-a-pack manifest/inventory view.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = { ...device('desktop1440'), render: () => <AdminThemes /> };
export const OverviewIPad: Story = { ...device('ipad1180'), name: 'Overview iPad', render: () => <AdminThemes /> };
export const OverviewPhone: Story = { ...device('phone390'), name: 'Overview Phone', render: () => <AdminThemes /> };

export const BlogABExperiment: Story = {
  name: 'Blog A/B Experiment',
  ...device('desktop1440'),
  render: () => <AdminShell><BlogExperiment /></AdminShell>,
};

export const Results: Story = {
  name: 'Results Scorecard',
  ...device('desktop1440'),
  render: () => <AdminShell><ResultsScorecard /></AdminShell>,
};

export const PackContents: Story = {
  name: 'Pack Manifest And Inventory',
  ...device('desktop1440'),
  render: () => <AdminShell><PackInventory /></AdminShell>,
};

export const PackContentsNavyLime: Story = {
  name: 'Pack Inventory — Navy Lime',
  ...device('desktop1440'),
  render: () => <AdminShell><PackInventory initialPackId="navy-lime" /></AdminShell>,
};
