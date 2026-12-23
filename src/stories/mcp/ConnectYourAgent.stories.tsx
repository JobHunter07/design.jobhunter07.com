import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ConnectYourAgent } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Connect Your Agent',
  component: ConnectYourAgent,
  argTypes: {
    ...mcpArgTypes,
    agent: { control: 'radio', options: ['claude', 'chatgpt', 'gemini', 'other'] },
  },
  args: { ...balancedStoneArgs, agent: 'claude' as const },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Connect Your Agent: Claude / ChatGPT / Gemini / Other tabs (clickable), plain steps and a copyable config with a mock key. Endpoint https://mcp.jobhunter07.com/mcp.' } },
  },
} satisfies Meta<typeof ConnectYourAgent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Claude: Story = { args: { agent: 'claude' } };
export const ChatGpt: Story = { args: { agent: 'chatgpt' } };
export const Gemini: Story = { args: { agent: 'gemini' } };
export const Other: Story = { args: { agent: 'other' } };
export const Dark: Story = { args: { ...darkArgs, agent: 'claude' } };
export const SageTrailhead: Story = { args: { ...sageTrailheadArgs, agent: 'gemini' } };
export const SlateDispatch: Story = { args: { ...slateDispatchArgs, agent: 'other' } };
