import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ThemeMaker } from '../../components/themes-hub';

const meta: Meta<typeof ThemeMaker> = {
  title: 'Themes/Theme Maker',
  component: ThemeMaker,
  parameters: {
    docs: {
      description: {
        component:
          'Create Own Theme wizard (plans#11): exactly 3 steps — base colors, ' +
          'accents + radius/density/font, name & save — one thing per screen, ' +
          'live per-section previews on every step. Contrast guardrail: text ' +
          'below 4.5:1 warns in plain words and blocks Save. Everything gets MCP tools (Brian, Dec 22): themes are MCP-controllable, so a user AI agent can design and apply a theme for them. Not a designer? No problem — give it to your AI agent and make it yours. Now, what are you going to design?',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof ThemeMaker>;

export const Wizard: Story = {};
export const FromDark: Story = { args: { startFrom: 'dark' } };
export const FromSlateDispatch: Story = { args: { startFrom: 'slate-dispatch' } };
