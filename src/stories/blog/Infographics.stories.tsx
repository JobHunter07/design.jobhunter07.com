import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Infographic } from '../../components/blog/Infographics';

const meta = {
  title: 'Blog/Infographics',
  component: Infographic,
  parameters: { layout: 'padded', docs: { description: { component:
    'QA #21 infographic-first inlines (Brian 2026-12-20): code-generated SVG from post data — zero neurons, unique because the data is. Flux photos are hero-only (1/post); data-shaped inline visuals render from these templates. Everything visual lives in design Storybook, even images. Generator mirrored in blog src/lib/infographics.mjs; keep in sync.' } } },
} satisfies Meta<typeof Infographic>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BarChart: Story = { args: { type: 'bars', title: 'Response Rate By Reply Time', subtitle: 'Illustrative example', data: 'Under 48h:86%;3-7 Days:41%;Ghosted:12%', caption: 'The 48-hour clock, in numbers.' } };
export const Timeline: Story = { args: { type: 'timeline', title: 'The 48-Hour Clock', subtitle: 'An answer is respect', data: 'Hour 0: Match card lands|Within 48 Hours: A real answer, yes or no|No Answer: Walk away clean' } };
export const FiveGates: Story = { args: { type: 'gates', title: 'Five Hard Gates Run First', data: 'Pay|Remote|Contract Shape|Work Authorization|Availability' } };
export const FitScore: Story = { args: { type: 'fit', title: 'Fit Score Breakdown', subtitle: '80+ sends a card', score: '86', data: 'Skills Needed:40;Depth And Recency:25;Seniority:15;Preferences:10;Availability:10' } };
export const Compare: Story = { args: { type: 'compare', title: 'Old Way Vs Hunt Way', old: 'Keyword games|Mystery pay|Ghosting is normal', new: 'Skills needed, plainly|Real range up front|Answer in 48 hours' } };
export const ShareCard: Story = { args: { type: 'share', title: 'Share Card', data: 'You Hunt. You Choose. You Strike.', subtitle: 'Seekers free forever · #JobHunter07' } };
export const HeroTreatment: Story = { args: { type: 'hero', title: 'Hero Treatment', data: 'The Summit Is For Everybody', subtitle: 'Gradient, compass sun, trail peaks, typography — no photo needed' } };

// HERO GUIDELINES AND RULES (Brian 2026-12-20): Storybook captures the
// standard every hero flows — NOT a story per post hero.
const TOKENS: [string, string][] = [
  ['Deep Sage', '#1E3A2C'], ['Sage', '#446B54'], ['Burnt Orange', '#E86A2C'],
  ['Gold', '#E9B44C'], ['Cream', '#F7F1E3'], ['Light Ground', '#F3E9D2'],
];
export const HeroStandard: Story = {
  name: 'Hero Standard — Guidelines And Rules',
  args: { type: 'hero', title: 'Hero Standard' },
  render: () => (
    <div style={{ fontFamily: 'Georgia, serif', color: '#1E3A2C', maxWidth: 900 }}>
      <Infographic type="hero" title="Hero Standard" data="Patterns In Real Systems" subtitle="Building JobHunter07" />
      <h3>Format</h3>
      <ul>
        <li>1600×1000 PNG (SVG source), gradient sage ground, glow circles corners.</li>
        <li>Category pill top-left, burnt orange, cream caps, letter-spaced.</li>
        <li>Accent rule 86×14 at x110 y300; title left x108, Georgia 74 bold, max 3 lines.</li>
        <li>JOBHUNTER07 label under title, sans 34 bold, letter-spacing 6, burnt orange.</li>
        <li>Motif right half, one motif per post, never reused with same title.</li>
      </ul>
      <h3>Motif Rules</h3>
      <ul>
        <li>Library (35 motifs, code-generated in the blog repo): graph, compass, clock, rocket, gates, funnel, card, editor, bug, waves, stages, profile, spec, blocks, moon, calc, ledger, ghost, prompt, tags, heat, toll, ruler, mockup, broadcast, repo, lock, gauge, dns, crawler, bucket, shield, loop, key, runway.</li>
        <li>Pick the motif that names the subject: key for passkeys and sessions, runway for a free-tier ceiling, shield for a permission layer, loop for a redirect.</li>
        <li>Geometric shapes only, brand tokens only, no AI text, no stock-photo look.</li>
        <li>Flux human photo optional only where a human scene earns it.</li>
      </ul>
      <h3>Do / Don&apos;t</h3>
      <ul>
        <li>Do: unique motif + title per post, Title Case, cream on deep sage or deep on light ground.</li>
        <li>Don&apos;t: reuse a hero, center the title, add extra logos, use off-brand colors, bake body text in.</li>
      </ul>
    </div>
  ),
};
export const PaletteTokens: Story = {
  name: 'Hero Palette Tokens',
  args: { type: 'hero', title: 'Palette' },
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontFamily: 'sans-serif' }}>
      {TOKENS.map(([name, hex]) => (
        <div key={hex} style={{ width: 150 }}>
          <div style={{ background: hex, height: 90, borderRadius: 12, border: '1px solid #ccc' }} />
          <div style={{ fontWeight: 700, marginTop: 6 }}>{name}</div>
          <div>{hex}</div>
        </div>
      ))}
    </div>
  ),
};
export const HeroLightVariant: Story = {
  name: 'Hero Light Variant (Guideline)',
  args: { type: 'hero', title: 'Hero Light', data: 'Decisions Stay Human', subtitle: 'Building JobHunter07' },
};
