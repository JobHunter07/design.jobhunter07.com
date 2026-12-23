import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AdminDashboard } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Admin Dashboard',
  component: AdminDashboard,
  argTypes: {
    palette: { control: 'select', options: ['gemini', 'neutral', 'sage', 'cream', 'contrast'] },
    mode: { control: 'radio', options: ['light', 'dark'] },
    radius: { control: { type: 'range', min: 0, max: 28, step: 2 } },
    density: { control: 'radio', options: ['comfortable', 'compact'] },
    font: { control: 'select', options: ['serif-sans', 'sans', 'serif'] },
    colorPage: { control: 'color' }, colorCard: { control: 'color' },
    colorRecessed: { control: 'color' }, colorBorder: { control: 'color' },
    colorInk: { control: 'color' }, colorMeta: { control: 'color' },
    colorCta: { control: 'color' }, colorSage: { control: 'color' },
    colorSlate: { control: 'color' }, colorOchre: { control: 'color' },
    colorPlum: { control: 'color' }, colorStone: { control: 'color' },
    laneNow: { control: 'color' }, laneNext: { control: 'color' },
    laneLater: { control: 'color' }, laneWatch: { control: 'color' },
    laneNeedsBrian: { control: 'color' }, laneNeedsUser: { control: 'color' },
    typeBug: { control: 'color' }, typePrivacy: { control: 'color' },
    typeAccount: { control: 'color' }, typeBilling: { control: 'color' },
    typeMatching: { control: 'color' }, typeFeature: { control: 'color' },
    typeQuestion: { control: 'color' }, typeInternal: { control: 'color' },
  },
  args: { palette: 'gemini', mode: 'light', radius: 20, density: 'comfortable', font: 'serif-sans' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Brian-only first screen: top strip (open, P0/P1, 48-hour breaches/at-risk, median first reply, median resolution), lanes Now/Next/Later/Watch/Needs Brian/Needs User with type, source, unique people, score breakdown, and 48-hour clock on every card, then source mix and timing stats.' } },
  },
} satisfies Meta<typeof AdminDashboard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstScreen: Story = {};
export const NeutralFirst: Story = { args: { palette: 'neutral', mode: 'light', radius: 20, density: 'comfortable', font: 'serif-sans' } };
export const NeutralDark: Story = { args: { palette: 'neutral', mode: 'dark', radius: 20, density: 'comfortable', font: 'serif-sans' } };
export const DarkMode: Story = { args: { palette: 'gemini', mode: 'dark', radius: 20, density: 'comfortable', font: 'serif-sans' } };
export const SageCompact: Story = { args: { palette: 'sage', mode: 'light', radius: 12, density: 'compact', font: 'sans' } };
export const CreamSerif: Story = { args: { palette: 'cream', mode: 'light', radius: 24, density: 'comfortable', font: 'serif' } };
