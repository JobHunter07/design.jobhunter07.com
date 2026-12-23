import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ToolDirectory } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Tool Directory',
  component: ToolDirectory,
  argTypes: mcpArgTypes,
  args: balancedStoneArgs,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Tool Directory: all 29 live tools grouped — 14 Profile, Range & Imports, 10 Themes & Settings, 5 Support — with Read/Write/Compute and confirm-before-write labels, plus live search.' } },
  },
} satisfies Meta<typeof ToolDirectory>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const Dark: Story = { args: darkArgs };
export const SageTrailhead: Story = { args: sageTrailheadArgs };
export const SlateDispatch: Story = { args: slateDispatchArgs };
