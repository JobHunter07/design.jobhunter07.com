import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Infographic } from '../../components/blog/Infographics';

const meta = {
  title: 'Blog/Infographics',
  component: Infographic,
  parameters: { layout: 'padded', docs: { description: { component:
    'QA #21 infographic-first inlines (Brian 2026-12-20): code-generated SVG from post data — zero neurons, unique because the data is. Flux photos are hero-only (1/post); data-shaped inline visuals render from these templates. Everything visual lives in design Storybook, even images. Generator mirrored in blog src/lib/infographics.mjs; keep in sync.' } } },
} satisfies Meta<typeof Infographic>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BarChart: Story = { args: { type: 'bars', title: 'Response Rate By Reply Time', subtitle: 'Illustrative example', data: 'Under 48h:86%;3-7 Days:41%;Ghosted:12%', caption: 'The 48-hour clock, in numbers.' } };
export const Timeline: Story = { args: { type: 'timeline', title: 'The 48-Hour Clock', subtitle: 'An answer is respect', data: 'Hour 0: Match card lands|Within 48 Hours: A real answer, yes or no|No Answer: Walk away clean' } };
export const FiveGates: Story = { args: { type: 'gates', title: 'Five Hard Gates Run First', data: 'Pay|Remote|Contract Shape|Work Authorization|Availability' } };
export const FitScore: Story = { args: { type: 'fit', title: 'Fit Score Breakdown', subtitle: '80+ sends a card', score: '86', data: 'Skills Needed:40;Depth And Recency:25;Seniority:15;Preferences:10;Availability:10' } };
export const Compare: Story = { args: { type: 'compare', title: 'Old Way Vs Hunt Way', old: 'Keyword games|Mystery pay|Ghosting is normal', new: 'Skills needed, plainly|Real range up front|Answer in 48 hours' } };
export const ShareCard: Story = { args: { type: 'share', title: 'Share Card', data: 'You Hunt. You Choose. You Strike.', subtitle: 'Seekers free forever · #JobHunter07' } };
export const HeroTreatment: Story = { args: { type: 'hero', title: 'Hero Treatment', data: 'The Summit Is For Everybody', subtitle: 'Gradient, compass sun, trail peaks, typography — no photo needed' } };
