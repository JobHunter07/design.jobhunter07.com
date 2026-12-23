import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { McpGuides } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Guides',
  component: McpGuides,
  argTypes: mcpArgTypes,
  args: balancedStoneArgs,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Guides cards: connect in 2 minutes, import your resume with your agent, Range, themes by agent, Support, safety/scopes/revoking. Each guide ends with the exact sentence to say to your agent.' } },
  },
} satisfies Meta<typeof McpGuides>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const Dark: Story = { args: darkArgs };
export const SageTrailhead: Story = { args: sageTrailheadArgs };
export const SlateDispatch: Story = { args: slateDispatchArgs };
