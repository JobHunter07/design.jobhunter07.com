import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TokenExport } from '../../components/themes-hub';
import { JH_PRESETS } from '../../design/tokens/jh-theme';

const meta: Meta<typeof TokenExport> = {
  title: 'Themes/Token Export',
  component: TokenExport,
  parameters: {
    docs: {
      description: {
        component:
          'Token export (plans#11): paste-ready CSS variables plus the JSON ' +
          'record the themes hub stores. Brian plays in Token Controls, ' +
          'exports, and the pick becomes the site theme.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof TokenExport>;

export const SageTrailhead: Story = { args: { theme: JH_PRESETS['sage-trailhead'] } };
export const BalancedStone: Story = { args: { theme: JH_PRESETS['balanced-stone'] } };
export const Dark: Story = { args: { theme: JH_PRESETS.dark } };
