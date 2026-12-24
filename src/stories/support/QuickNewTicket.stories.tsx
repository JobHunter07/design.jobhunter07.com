import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { QuickNewTicket } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Quick New Ticket',
  component: QuickNewTicket,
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
    docs: { description: { component: 'Quick New Support Request modal: How Can We Help With The Hunt, role pills Seeker/Talent Hunter/Recruiter Partner, name, 8 ticket types, email preferred/no phone, subject, Normal/High suggested urgency (triage sets real severity), details, Submit Request. Public submit stays the one-thing-per-screen wizard.' } },
  },
} satisfies Meta<typeof QuickNewTicket>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HowCanWeHelp: Story = { args: { variant: 'public' } };
export const AdminVariant: Story = { args: { variant: 'admin' } };
export const DarkModal: Story = { args: { variant: 'public', preset: 'balanced-stone', mode: 'dark' } };
