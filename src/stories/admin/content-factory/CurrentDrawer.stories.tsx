import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { CurrentDrawer } from '../../../components/admin/content-factory/ContentFactory';
import { PARKED_THREE } from '../../../components/admin/content-factory/data';

const meta = {
  title: 'Admin/Content Factory/Current Drawer (Interim)',
  component: CurrentDrawer,
  parameters: { layout: 'padded', docs: { description: { component:
    'The interim drawer live today: clickable cards, plain-text summary, Approve & Release / Send Back / Retire. Kept until Parked Review v4 passes TDD + E2E — it is the only way to decide on the parked three tonight. This is the before picture.' } } },
} satisfies Meta<typeof CurrentDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ParkedPost: Story = {};
export const HeldByBrian: Story = { args: { item: PARKED_THREE[2] } };
export const LowScore44: Story = { args: { item: PARKED_THREE[1] } };
