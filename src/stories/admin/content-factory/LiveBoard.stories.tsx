import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { LiveBoard } from '../../../components/admin/content-factory/ContentFactory';
import { BOARD_COUNTS } from '../../../components/admin/content-factory/data';

const meta = {
  title: 'Admin/Content Factory/Live Board',
  component: LiveBoard,
  parameters: { layout: 'fullscreen', docs: { description: { component:
    'Existing Admin surface, as live: HUD totals, the nine-worker line, and the Live Board — eight station-bay lanes (Idea → Parked), cards flow toward Published, tap any card to review. Counts are the real board checked 2026-12-19 evening (21 published, 1 drafted, 4 idea, 3 parked); card titles beyond the parked three are labelled examples. No live fetch in Storybook.' } } },
} satisfies Meta<typeof LiveBoard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Full board exactly as Brian sees it, parked lane included. */
export const FullBoard: Story = {};
/** Board with parked/held cards selectable — bulk bar appears (see Bulk Bar stories). */
export const SelectableParked: Story = { args: { selectable: true } };
/** Empty board state: every lane awaiting work. */
export const EmptyBoard: Story = { args: { items: [], counts: { idea:0, researched:0, drafted:0, edited:0, 'seo-ready':0, 'gate-passed':0, published:0, parked:0 } } };
export const CountsOnly = { render: () => <p>Published {BOARD_COUNTS.published} · Parked {BOARD_COUNTS.parked}</p> };
