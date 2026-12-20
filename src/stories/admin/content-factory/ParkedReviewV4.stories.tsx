import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ParkedReview } from '../../../components/admin/content-factory/ParkedReview';
import { PARKED_THREE } from '../../../components/admin/content-factory/data';

const meta = {
  title: 'Admin/Content Factory/Parked Review V4',
  component: ParkedReview,
  parameters: { layout: 'fullscreen', docs: { description: { component:
    'Approved mock v4 (Brian, 2026-12-19): segmented tabs — four equal quarters, one line each, Preview / Hold Notes / History / Markdown, active tab dark; full-post preview scrollable top to bottom, nothing truncated, persistent Preview — not live banner; highlighted hold and missing-asset notes in place; Held By Brian vs Parked as distinct states; actions AI Edit / Manual Edit / Resend To Editor / Approve / Schedule / Publish Now / Send Back / Retire. Publish Now still runs check-content and refuses with reasons (try it). Design source for OpenSpec change parked-post-review.' } } },
} satisfies Meta<typeof ParkedReview>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Hiring Criteria (82, loop 3): missing hero + missing figure highlighted in place. */
export const PreviewParked82: Story = {};
/** Worst Time To Update Your Skills: Held By Brian, no score, release is Brian's call. */
export const PreviewHeldByBrian: Story = { args: { item: PARKED_THREE[2] } };
/** Broken Hiring Process (44): low score, merge-or-retire territory. */
export const PreviewParked44: Story = { args: { item: PARKED_THREE[1] } };
export const HoldNotesTab: Story = { args: { initialTab: 'notes' } };
export const HistoryTab: Story = { args: { initialTab: 'history' } };
export const MarkdownTab: Story = { args: { initialTab: 'markdown' } };
