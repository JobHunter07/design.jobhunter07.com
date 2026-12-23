import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ThemeMakerPage } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Theme Maker',
  component: ThemeMakerPage,
  argTypes: {
    preset: { control: 'select', options: ['balanced-stone', 'sage-trailhead', 'slate-dispatch', 'dark'] },
    mode: { control: 'radio', options: ['light', 'dark'] },
    radius: { control: { type: 'range', min: 10, max: 26, step: 1 } },
    density: { control: 'radio', options: ['comfortable', 'compact'] },
    font: { control: 'select', options: ['serif-sans', 'sans', 'serif'] },
    colorPage: { control: 'color' }, colorCard: { control: 'color' },
    colorRecessed: { control: 'color' }, colorBorder: { control: 'color' },
    colorInk: { control: 'color' }, colorMeta: { control: 'color' },
    colorCta: { control: 'color' }, colorSage: { control: 'color' },
    colorSlate: { control: 'color' }, colorOchre: { control: 'color' },
    colorPlum: { control: 'color' },
  },
  args: { preset: 'balanced-stone', mode: 'light', density: 'comfortable', font: 'serif-sans' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Gemini #4 theme system (Brian Dec 22, 2026 10:52 PM ET): Settings Theme tab with Balanced Stone / Sage Trailhead / Slate Dispatch / Dark dropdown + swatch preview, Create Own Theme 3-step Theme Maker (Step 1 base colors, Step 2 accents + radius 10-26, Step 3 name & save adds to dropdown and selects it), per-section live previews Header / Ticket Card / Stats & Mix / Buttons, contrast warnings. Same --jh-* token model as the Support app; admin pick is the public/guest default, per-user preference wins. Reference screenshots in JobHunter07/tickets change assets design-reference-theme-maker.' } },
  },
} satisfies Meta<typeof ThemeMakerPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BalancedStone: Story = {};
export const SageTrailhead: Story = { args: { preset: 'sage-trailhead' } };
export const SlateDispatch: Story = { args: { preset: 'slate-dispatch', radius: 16 } };
export const Dark: Story = { args: { preset: 'dark', mode: 'dark' } };
