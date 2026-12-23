import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TrackingPage } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Tracking Page',
  component: TrackingPage,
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
    docs: { description: { component: 'Reporter tracking page: status timeline, human replies, and timing in the open (received, first reply, resolved). Resolved state shows the 14-day reopen window with one-tap reopen. Sample is Ticket #1, Benjamin, first name only, LinkedIn DM.' } },
  },
} satisfies Meta<typeof TrackingPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WorkingOnIt: Story = { args: { state: 'working' } };
export const ResolvedReopenWindow: Story = { args: { state: 'resolved' } };
