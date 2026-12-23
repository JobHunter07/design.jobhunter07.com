import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CreateKeyWizard } from '../../components/mcp';
import {
  balancedStoneArgs, darkArgs, mcpArgTypes, sageTrailheadArgs, slateDispatchArgs,
} from './themeArgs';

const meta = {
  title: 'MCP/Create Key Wizard',
  component: CreateKeyWizard,
  argTypes: {
    ...mcpArgTypes,
    step: { control: 'radio', options: ['name', 'scopes', 'copy'] },
  },
  args: { ...balancedStoneArgs, step: 'name' as const },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Create Key wizard, one thing per screen: Step 1 Name Your Key, Step 2 Choose Scopes, Step 3 Copy It Once. Steps are clickable. The copy-once key is a clearly labelled mock — never a real key.' } },
  },
} satisfies Meta<typeof CreateKeyWizard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NameYourKey: Story = { args: { step: 'name' } };
export const ChooseScopes: Story = { args: { step: 'scopes' } };
export const CopyOnce: Story = { args: { step: 'copy' } };
export const Dark: Story = { args: { ...darkArgs, step: 'copy' } };
export const SageTrailhead: Story = { args: { ...sageTrailheadArgs, step: 'scopes' } };
export const SlateDispatch: Story = { args: { ...slateDispatchArgs, step: 'name' } };
