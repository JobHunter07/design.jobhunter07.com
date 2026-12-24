import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { KnowledgeBase } from '../../components/support/TicketPipeline';

const meta = {
  title: 'Support/Knowledge Base',
  component: KnowledgeBase,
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
    docs: { description: { component: 'Trailhead Field Guides from the reference screenshots: 48-Hour Reply Clock, pay floors, verified pay bands, Recruiter Partner collaboration. Thesis line and footer per reference.' } },
  },
} satisfies Meta<typeof KnowledgeBase>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TrailheadFieldGuides: Story = {};
