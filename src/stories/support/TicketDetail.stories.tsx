import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TicketDetail } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Ticket Detail',
  component: TicketDetail,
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
    colorPlum: { control: 'color' }, colorStone: { control: 'color' },
    laneNow: { control: 'color' }, laneNext: { control: 'color' },
    laneLater: { control: 'color' }, laneWatch: { control: 'color' },
    laneAdminHelp: { control: 'color' }, laneWaitingOnUser: { control: 'color' },
    typeBug: { control: 'color' }, typePrivacy: { control: 'color' },
    typeAccount: { control: 'color' }, typeBilling: { control: 'color' },
    typeMatching: { control: 'color' }, typeFeature: { control: 'color' },
    typeQuestion: { control: 'color' }, typeInternal: { control: 'color' },
  },
  args: { preset: 'balanced-stone', mode: 'light', radius: 20, density: 'comfortable', font: 'serif-sans' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Ticket #1 detail: source and timing table (channel, reporter, received/triaged/first reply/notified, ET), triage score breakdown with band, bot tags and claim lease. Benjamin, first name only, no email or PII.' } },
  },
} satisfies Meta<typeof TicketDetail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TicketOne: Story = {};
export const BalancedStoneDarkDetail: Story = { args: { preset: 'balanced-stone', mode: 'dark' } };
