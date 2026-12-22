import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { BountyMessageMatch, HuntMessageMatch } from '../../components/clarity-dec22/MessageMatch';
import { device } from '../blog-v2/viewports';

// Clarity Dec 22 #6: first screen repeats the LinkedIn post promise.
// Hunt seeker variant + Bounty Talent Hunter variant.
const meta = { title: 'Landing/Message Match', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const HuntSeeker: Story = { name: 'Hunt Seeker First Screen', ...device('desktop1440'), render: () => <HuntMessageMatch /> };
export const BountyTalentHunter: Story = { name: 'Bounty Talent Hunter First Screen', ...device('desktop1440'), render: () => <BountyMessageMatch /> };
export const HuntSeekerPhone: Story = { name: 'Hunt Seeker Phone 390', ...device('phone390'), render: () => <HuntMessageMatch /> };
export const BountyTalentHunterPhone: Story = { name: 'Bounty Talent Hunter Phone 390', ...device('phone390'), render: () => <BountyMessageMatch /> };
