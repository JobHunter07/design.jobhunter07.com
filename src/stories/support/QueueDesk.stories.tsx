import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { QueueDesk } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Queue Desk',
  component: QueueDesk,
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
    docs: { description: { component: 'Reference layout (Brian Gemini screenshots Dec 22, 2026): top nav with burnt-orange New Support Request, Support & Triage Desk / Active Role & Account Queue, left queue search + All/Open/Waiting/Resolved filters + ticket cards, right detail desk with verified pill, status dropdown, Reply SLA/Trail Area/Priority strip, conversation cards, Draft Response canned-insert chips, Resolve Ticket + Send Reply & Mark Waiting. Subline is support.jobhunter07.com per spec.' } },
  },
} satisfies Meta<typeof QueueDesk>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ActiveQueue: Story = {};
export const BalancedStoneDarkQueue: Story = { args: { preset: 'balanced-stone', mode: 'dark' } };
