import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { Home, Post, Slider, ThumbnailGallery } from '../../components/blog-v3/TrailheadEditorial';
import { device } from '../blog-v2/viewports';

// Trailhead Editorial (v3) — pack id `trailhead-editorial` (Brian mock,
// Dec 24 2026). Sample content only; production uses real post data.
const meta = {
  title: 'v3 Blog/Trailhead Editorial',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Trailhead Editorial (v3): white header + nav + Set The Bounty pill, auto-rotating last-5 slider, featured + Stay In The Hunt rail + Popular Topics, Latest Posts x4, dark footer. Not the default pack; A/B-eligible. Every hub theme carries a screenshot thumbnail, no exceptions.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const HomeDesktop: Story = { name: 'Home — Desktop', ...device('desktop1440'), render: () => <Home /> };
export const HomeIPad: Story = { name: 'Home — iPad', ...device('ipad1180'), render: () => <Home /> };
export const HomePhone: Story = { name: 'Home — Phone', ...device('phone390'), render: () => <Home /> };
export const PostDesktop: Story = { name: 'Post — Desktop', ...device('desktop1440'), render: () => <Post /> };
export const PostPhone: Story = { name: 'Post — Phone', ...device('phone390'), render: () => <Post /> };

// Slider states
export const SliderSlide1: Story = { name: 'Slider — Slide 1 Of 5 Playing', ...device('desktop1440'), render: () => <Slider slide={0} state="playing" /> };
export const SliderSlide5: Story = { name: 'Slider — Slide 5 Of 5 Playing', ...device('desktop1440'), render: () => <Slider slide={4} state="playing" /> };
export const SliderPaused: Story = { name: 'Slider — Paused', ...device('desktop1440'), render: () => <Slider slide={1} state="paused" /> };
export const SliderReducedMotion: Story = { name: 'Slider — Reduced Motion', ...device('desktop1440'), render: () => <Slider slide={0} state="reduced-motion" /> };

// Every hub theme with its screenshot thumbnail (count == hub theme count)
export const ThemeThumbnailGallery: Story = { name: 'Theme Thumbnail Gallery — All Themes', ...device('desktop1440'), render: () => <ThumbnailGallery /> };
