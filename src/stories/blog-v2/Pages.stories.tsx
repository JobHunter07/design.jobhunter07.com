import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { HomePage, IndexPage, PostPageV2 } from '../../components/blog-v2';
import { device } from './viewports';

// v2 Blog pages: Home = Option 15 layout, Post = Options 17+18 combined.
// Source: blog openspec/changes/blog-redesign-v2/options2.md
const meta = { title: 'v2 Blog/Pages', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = { ...device('desktop1440'), render: () => <HomePage /> };
export const HomeIPad: Story = { ...device('ipad1180'), name: 'Home iPad', render: () => <HomePage /> };
export const HomePhone: Story = { ...device('phone390'), name: 'Home Phone', render: () => <HomePage /> };
export const PostPage: Story = { name: 'Post Page', ...device('desktop1440'), render: () => <PostPageV2 /> };
export const PostPageIPad: Story = { name: 'Post Page iPad', ...device('ipad834'), render: () => <PostPageV2 /> };
export const PostPagePhone: Story = { name: 'Post Page Phone', ...device('phone390'), render: () => <PostPageV2 /> };
export const Index: Story = { ...device('desktop1440'), render: () => <IndexPage /> };
