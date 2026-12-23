import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PresetGallery } from '../../components/themes-hub';

const meta: Meta<typeof PresetGallery> = {
  title: 'Themes/Presets',
  component: PresetGallery,
  parameters: {
    docs: {
      description: {
        component:
          'Preset themes for every JobHunter07 site (plans#11): Balanced Stone, ' +
          'Sage Trailhead, Slate Dispatch, Give the Gift of Hunting (Christmas, ' +
          'opt-in only — help keep seekers free forever), Dark. Dropdown with swatches; picking ' +
          'one applies it to the per-section previews instantly. Same --jh-* ' +
          'token model as Support — one model everywhere. Everything gets MCP tools (Brian, Dec 22): themes are MCP-controllable, so a user AI agent can design and apply a theme for them. Not a designer? No problem — give it to your AI agent and make it yours. Now, what are you going to design?',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof PresetGallery>;

export const Gallery: Story = {};
export const BalancedStone: Story = { args: { initial: 'balanced-stone' } };
export const SageTrailhead: Story = { args: { initial: 'sage-trailhead' } };
export const SlateDispatch: Story = { args: { initial: 'slate-dispatch' } };
export const Dark: Story = { args: { initial: 'dark' } };
export const GiveTheGiftOfHunting: Story = { args: { initial: 'give-the-gift-of-hunting' } };
