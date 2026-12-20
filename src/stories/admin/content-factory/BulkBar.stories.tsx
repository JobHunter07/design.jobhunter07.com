import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { BulkBar, BulkConfirmSheet, LiveBoard } from '../../../components/admin/content-factory/ContentFactory';

const meta = {
  title: 'Admin/Content Factory/Bulk Bar',
  component: BulkBar,
  parameters: { layout: 'padded', docs: { description: { component:
    'Bulk actions for selected parked/held cards: AI Edit, Resend To Editor, Approve, Schedule, Retire. Bulk always shows a confirm sheet listing each post; Retire needs a second confirmation; Publish Now is never bulk; bulk Approve runs check-content per post and reports refusals individually.' } } },
} satisfies Meta<typeof BulkBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ThreeSelected: Story = { render: () => <div className="cf"><BulkBar count={3} /></div> };
export const OneSelected: Story = { render: () => <div className="cf"><BulkBar count={1} /></div> };
export const ConfirmSheetWithRefusals: Story = { render: () => <BulkConfirmSheet /> };
export const OnTheBoard: Story = { render: () => <LiveBoard selectable /> };
