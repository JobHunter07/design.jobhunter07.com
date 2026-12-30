import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Brian, Dec 30 2026: Branched Menu Sidebar story showed the literal
// text "expand_more" (mirrored) instead of a chevron — the span used
// class "ms", which no stylesheet maps to the Material Symbols font
// (the design subset class is "material-symbols-rounded", scoped
// under .ood). The chevron is an inline SVG now, so Storybook needs
// no icon font for it. Guard against the ligature coming back.
describe('BranchedMenu chevron', () => {
  const source = readFileSync(
    new URL('./BranchedMenu.jsx', import.meta.url), 'utf8');
  it('renders an inline SVG chevron, never an icon-font ligature', () => {
    expect(source).not.toContain('>expand_more<');
    expect(source).not.toContain('className="ms ');
    expect(source).toContain('branched-menu__chevron');
    expect(source).toMatch(/<svg className="branched-ms"/);
  });
});
