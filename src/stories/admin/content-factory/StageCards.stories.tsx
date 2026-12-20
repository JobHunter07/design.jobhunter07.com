import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StageCard } from '../../../components/admin/content-factory/ContentFactory';
import { BOARD_ITEMS, PARKED_THREE } from '../../../components/admin/content-factory/data';

const meta = {
  title: 'Admin/Content Factory/Stage Cards',
  component: StageCard,
  parameters: { layout: 'padded', docs: { description: { component:
    'One card anatomy for every stage: category chip, score ring, title, keyword, crew chip, working state, age. Parked (defects, loops) and Held By Brian (waiting on release) are different chips — never one HELD label for both (mock v4).' } } },
} satisfies Meta<typeof StageCard>;
export default meta;
type Story = StoryObj<typeof meta>;
const wrap = (items: typeof BOARD_ITEMS) => (
  <div className="cf" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:12 }}>
    {items.map((i) => <StageCard key={i.slug} item={i} />)}
  </div>
);
/** A card from every populated stage. */
export const AllStages: Story = { args:{item:PARKED_THREE[0]}, render: () => wrap(BOARD_ITEMS) };
/** The real parked three: two defect-parked, one Held By Brian. */
export const ParkedVsHeld: Story = { args:{item:PARKED_THREE[0]}, render: () => wrap(PARKED_THREE) };
/** Gate-passed card: green border, awaiting the release train. */
export const GatePassed: Story = { args: { item: { slug:'gp', title:'Example: Gate Passed And Awaiting Train', category:'Hiring, Fixed', stage:'gate-passed', score:91, keyword:'gate passed', crew:'Muse', updated:'20m ago' } } };
/** Published card with score ring. */
export const Published: Story = { args: { item: BOARD_ITEMS.find((i) => i.stage === 'published') ?? PARKED_THREE[0] } };
