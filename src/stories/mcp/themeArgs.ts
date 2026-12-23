import {
  JH_DENSITIES, JH_FONT_PAIRINGS, JH_PRESETS,
  JH_RADIUS_MAX, JH_RADIUS_MIN,
} from '../../design/tokens/jh-theme';
import type { McpThemeProps } from '../../components/mcp';

/**
 * Shared MCP story controls (Refs #16), same pattern as Themes Token
 * Controls: every --jh-* color token is a color control, plus radius,
 * density and font pairing. Balanced Stone is the default args; Dark,
 * Sage Trailhead and Slate Dispatch are preset story variants.
 */
const color = { control: 'color' } as const;

export const mcpArgTypes = {
  canvas: color, card: color, recessed: color, border: color,
  ink: color, muted: color, cta: color, secondary: color,
  sage: color, ochre: color, plum: color,
  radius: { control: { type: 'range', min: JH_RADIUS_MIN, max: JH_RADIUS_MAX, step: 1 } },
  density: { control: 'select', options: [...JH_DENSITIES] },
  font: { control: 'select', options: [...JH_FONT_PAIRINGS] },
} as const;

export function presetArgs(id: string): McpThemeProps {
  const p = JH_PRESETS[id];
  return { ...p.tokens, radius: p.radius, density: p.density, font: p.font };
}

export const balancedStoneArgs = presetArgs('balanced-stone');
export const darkArgs = presetArgs('dark');
export const sageTrailheadArgs = presetArgs('sage-trailhead');
export const slateDispatchArgs = presetArgs('slate-dispatch');
