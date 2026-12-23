import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ActivityLog } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Activity Log',
  component: ActivityLog,
  argTypes: mcpArgTypes,
  args: balancedStoneArgs,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Activity Log: every call your agents made (mock data), plus Revoke All Keys with a confirm step — clickable in the story. Nothing happens in the dark.' } },
  },
} satisfies Meta<typeof ActivityLog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const Dark: Story = { args: darkArgs };
export const SageTrailhead: Story = { args: sageTrailheadArgs };
export const SlateDispatch: Story = { args: slateDispatchArgs };
