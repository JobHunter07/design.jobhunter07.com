import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { WorkerConsole } from '../../../components/admin/content-factory/ContentFactory';

const meta = {
  title: 'Admin/Content Factory/Worker Console',
  component: WorkerConsole,
  parameters: { layout: 'padded', docs: { description: { component:
    'Existing click-a-worker live console: timestamped feed, crew filter (All / Muse / Cloudflare), refreshes every 10s. Example lines; the live feed is Brian-only behind Admin login.' } } },
} satisfies Meta<typeof WorkerConsole>;
export default meta;
type Story = StoryObj<typeof meta>;
export const EditorConsole: Story = {};
export const CloudflareOnly: Story = { args: { worker: 'Writer', filter: 'CF' } };
export const EmptyFeed: Story = { args: { worker: 'Lessons Learned', empty: true } };
