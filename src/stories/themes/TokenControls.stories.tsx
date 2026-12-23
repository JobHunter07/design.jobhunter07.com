import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { SectionPreviews, TokenExport } from '../../components/themes-hub';
import {
  JH_DENSITIES, JH_FONT_PAIRINGS, JH_PRESETS, JH_RADIUS_MAX, JH_RADIUS_MIN,
  contrastProblems,
  type JhDensity, type JhFontPairing, type JhTheme,
} from '../../design/tokens/jh-theme';

/**
 * Every --jh-* token as a Storybook control (Brian, Dec 22 2026): play
 * with all colors + radius/density/font, watch the sections update, then
 * copy the export — the pick becomes the site theme.
 */
interface TokenControlsProps {
  canvas: string; card: string; recessed: string; border: string;
  ink: string; muted: string; cta: string; secondary: string;
  sage: string; ochre: string; plum: string;
  radius: number; density: JhDensity; font: JhFontPairing;
}

function TokenControls(props: TokenControlsProps) {
  const { radius, density, font, ...tokens } = props;
  const theme: JhTheme = { name: 'Playground Theme', tokens, radius, density, font };
  const problems = contrastProblems(theme);
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 860 }}>
      <h2 style={{ margin: 0 }}>Theme Playground — Every Token Is A Control</h2>
      <p style={{ margin: 0 }}>
        Open the Controls panel: all 11 color tokens, radius
        ({JH_RADIUS_MIN}–{JH_RADIUS_MAX}px), density, and font pairing.
        {problems.length > 0
          ? ` Warning: ${problems[0].message}`
          : ' Every text pair is readable (4.5:1 or better).'}
      </p>
      <SectionPreviews theme={theme} />
      <TokenExport theme={theme} />
    </div>
  );
}

const color = { control: 'color' } as const;
const meta: Meta<typeof TokenControls> = {
  title: 'Themes/Token Controls',
  component: TokenControls,
  argTypes: {
    canvas: color, card: color, recessed: color, border: color,
    ink: color, muted: color, cta: color, secondary: color,
    sage: color, ochre: color, plum: color,
    radius: { control: { type: 'range', min: JH_RADIUS_MIN, max: JH_RADIUS_MAX, step: 1 } },
    density: { control: 'select', options: [...JH_DENSITIES] },
    font: { control: 'select', options: [...JH_FONT_PAIRINGS] },
  },
};
export default meta;
type Story = StoryObj<typeof TokenControls>;

function presetArgs(id: string): TokenControlsProps {
  const p = JH_PRESETS[id];
  return { ...p.tokens, radius: p.radius, density: p.density, font: p.font };
}

export const Playground: Story = { args: presetArgs('sage-trailhead') };
export const BalancedStone: Story = { args: presetArgs('balanced-stone') };
export const SlateDispatch: Story = { args: presetArgs('slate-dispatch') };
export const Dark: Story = { args: presetArgs('dark') };
