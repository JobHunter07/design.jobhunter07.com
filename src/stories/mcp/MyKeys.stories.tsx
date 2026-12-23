import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MyKeys } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/My Keys',
  component: MyKeys,
  argTypes: { ...mcpArgTypes, empty: { control: 'boolean' } },
  args: balancedStoneArgs,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'My Keys list: one key per agent, masked jh07_MOCK_•••• values only, scopes, created/last used, revoke per key (clickable in the story). Mock data labelled; never a real key.' } },
  },
} satisfies Meta<typeof MyKeys>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const Dark: Story = { args: darkArgs };
export const SageTrailhead: Story = { args: sageTrailheadArgs };
export const SlateDispatch: Story = { args: slateDispatchArgs };
export const EmptyState: Story = { args: { empty: true } };
