import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { McpHome } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Home',
  component: McpHome,
  argTypes: mcpArgTypes,
  args: balancedStoneArgs,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'mcp.jobhunter07.com home explainer (Brian L4, Dec 23 2026, Refs #16): what MCP is in plain words, 29 tools, three steps, safety by design. Balanced Stone default; every --jh-* color is a control. Mock data labelled.' } },
  },
} satisfies Meta<typeof McpHome>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const Dark: Story = { args: darkArgs };
export const SageTrailhead: Story = { args: sageTrailheadArgs };
export const SlateDispatch: Story = { args: slateDispatchArgs };
