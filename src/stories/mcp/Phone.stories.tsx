import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { McpPhone } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Phone',
  component: McpPhone,
  argTypes: {
    ...mcpArgTypes,
    screen: { control: 'radio', options: ['home', 'keys'] },
  },
  args: { ...balancedStoneArgs, screen: 'home' as const },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Phone variant: 390px frame, bottom nav Home / Keys / Tools / Guides (clickable), one thing per screen. Dark and preset variants included.' } },
  },
} satisfies Meta<typeof McpPhone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PhoneHome: Story = { args: { screen: 'home' } };
export const PhoneMyKeys: Story = { args: { screen: 'keys' } };
export const PhoneDark: Story = { args: { ...darkArgs, screen: 'home' } };
export const PhoneDarkKeys: Story = { args: { ...darkArgs, screen: 'keys' } };
export const SageTrailhead: Story = { args: { ...sageTrailheadArgs, screen: 'home' } };
export const SlateDispatch: Story = { args: { ...slateDispatchArgs, screen: 'keys' } };
