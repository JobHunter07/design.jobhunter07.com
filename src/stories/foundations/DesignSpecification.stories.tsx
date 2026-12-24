import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useGlobals } from 'storybook/preview-api';
import React from 'react';

import {
  JH_BRAND,
  JH_BREAKPOINTS,
  JH_CONTRAST,
  JH_GRID,
  JH_LEGACY_TOKEN_COLLISIONS,
  JH_RADIUS,
  JH_SPACING,
  JH_TOUCH,
  JH_TYPE,
  JH_FONT_STACKS,
} from '../../design/tokens/scale';
import { theme } from '../../design/tokens/theme';

type ThemeMode = keyof typeof theme;

/**
 * Foundations / Design Specification — visual half of DESIGN.md
 * (repo root). All values come from src/design/tokens/scale.ts and
 * theme.ts; no raw hex, no network. Six systems researched
 * 2026-12-23; JobHunter07 constraints win (see DESIGN.md §0, §2.1).
 */
const DesignSpecificationPage: React.FC<{ mode: ThemeMode }> = ({ mode }) => {
  const palette = theme[mode].palette;
  const section: React.CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: JH_RADIUS.card,
    padding: JH_SPACING[6],
    marginBottom: JH_SPACING[6],
  };
  const h2: React.CSSProperties = {
    fontFamily: JH_FONT_STACKS.display,
    fontSize: JH_TYPE.h2.size,
    lineHeight: `${JH_TYPE.h2.lineHeight}px`,
    margin: `0 0 ${JH_SPACING[4]}px`,
  };
  const body: React.CSSProperties = {
    fontFamily: JH_FONT_STACKS.body,
    fontSize: JH_TYPE.body.size,
    lineHeight: `${JH_TYPE.body.lineHeight}px`,
  };
  const small: React.CSSProperties = {
    fontFamily: JH_FONT_STACKS.body,
    fontSize: JH_TYPE.bodySmall.size,
    lineHeight: `${JH_TYPE.bodySmall.lineHeight}px`,
    color: palette.mutedText,
  };

  return (
    <div
      style={{
        ...body,
        padding: JH_SPACING[8],
        backgroundColor: palette.bg,
        color: palette.text,
        maxWidth: JH_GRID.browseMaxWidth,
        margin: '0 auto',
      }}
    >
      <h1
        style={{
          fontFamily: JH_FONT_STACKS.display,
          fontSize: JH_TYPE.h1.size,
          lineHeight: `${JH_TYPE.h1.lineHeight}px`,
          margin: `0 0 ${JH_SPACING[3]}px`,
        }}
      >
        Design Specification
      </h1>
      <p style={{ ...body, margin: `0 0 ${JH_SPACING[8]}px`, maxWidth: JH_GRID.wizardMaxWidth }}>
        One spacing scale, one type scale, 48px targets, sage for structure and burnt-orange for
        the next action only. Full spec: DESIGN.md at the repo root. Theme mode: {mode} (toolbar
        toggle named Theme).
      </p>

      <section style={section} aria-label="Brand color">
        <h2 style={h2}>Brand Color — Never Paired</h2>
        <div style={{ display: 'flex', gap: JH_SPACING[4], flexWrap: 'wrap' }}>
          <div
            style={{
              backgroundColor: JH_BRAND.sage,
              color: palette.surface,
              borderRadius: JH_RADIUS.card,
              padding: JH_SPACING[4],
              minWidth: 240,
            }}
          >
            <strong>Sage {JH_BRAND.sage}</strong>
            <div>Structure, selected states. {JH_CONTRAST.sageOnWhite}:1 on white.</div>
          </div>
          <div
            style={{
              backgroundColor: JH_BRAND.orange,
              color: palette.surface,
              borderRadius: JH_RADIUS.card,
              padding: JH_SPACING[4],
              minWidth: 240,
            }}
          >
            <strong>Burnt-Orange {JH_BRAND.orange}</strong>
            <div>Next action only. {JH_CONTRAST.whiteOnOrange}:1 white-on — no small text on cream.</div>
          </div>
        </div>
        <p style={small}>
          Sage on orange is {JH_CONTRAST.sageOnOrange}:1 — never pair them for text, icons, or
          meaning. Contrast floor {JH_CONTRAST.normalText}:1 normal text,{' '}
          {JH_CONTRAST.largeTextAndUi}:1 large text/icons/UI. Never color alone: icon + label +
          position.
        </p>
      </section>

      <section style={section} aria-label="Spacing scale">
        <h2 style={h2}>Spacing — 4 Base, 8 Rhythm, No Mixing</h2>
        {Object.entries(JH_SPACING).map(([key, value]) => (
          <div
            key={key}
            style={{ display: 'flex', alignItems: 'center', gap: JH_SPACING[3], marginBottom: JH_SPACING[2] }}
          >
            <span style={{ ...small, width: 140 }}>--jh-space-{key}</span>
            <span
              style={{
                display: 'inline-block',
                width: value,
                height: JH_SPACING[4],
                backgroundColor: JH_BRAND.sage,
                borderRadius: JH_SPACING[1],
              }}
            />
            <span style={small}>{value}px</span>
          </div>
        ))}
        <p style={small}>
          Bands: 4–8 inside components, 12–24 card padding/related blocks, 32–80 section
          separation. The one thing on a screen gets 32–48px clear space.
        </p>
      </section>

      <section style={section} aria-label="Type scale">
        <h2 style={h2}>Type — DM Serif Title Case, DM Sans Body</h2>
        {(Object.entries(JH_TYPE) as Array<[string, (typeof JH_TYPE)[keyof typeof JH_TYPE]]>).map(
          ([key, style]) => (
            <div key={key} style={{ marginBottom: JH_SPACING[3] }}>
              <div
                style={{
                  fontFamily: JH_FONT_STACKS[style.family],
                  fontSize: style.size,
                  lineHeight: `${style.lineHeight}px`,
                  fontWeight: style.weight,
                }}
              >
                {style.casing === 'Title Case' ? 'One Thing Per Screen' : 'One thing per screen, hand held the whole way.'}
              </div>
              <div style={small}>
                {key} · {style.size}/{style.lineHeight} · {style.casing}
              </div>
            </div>
          ),
        )}
        <p style={small}>12px caption is the floor — nothing smaller, anywhere.</p>
      </section>

      <section style={section} aria-label="Touch targets">
        <h2 style={h2}>Touch Targets — 48 Minimum, 56 Primary</h2>
        <div style={{ display: 'flex', gap: JH_SPACING[4], alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            style={{
              ...body,
              minHeight: JH_TOUCH.primary,
              padding: `${JH_SPACING[3]}px ${JH_SPACING[6]}px`,
              backgroundColor: JH_BRAND.orange,
              color: palette.surface,
              border: 'none',
              borderRadius: JH_RADIUS.control,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Primary Action · {JH_TOUCH.primary}px
          </button>
          <button
            type="button"
            style={{
              ...body,
              minHeight: JH_TOUCH.min,
              padding: `${JH_SPACING[3]}px ${JH_SPACING[4]}px`,
              backgroundColor: 'transparent',
              color: JH_BRAND.sage,
              border: `2px solid ${JH_BRAND.sage}`,
              borderRadius: JH_RADIUS.control,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Secondary · {JH_TOUCH.min}px
          </button>
          <span style={small}>
            Material icon {JH_TOUCH.icon}px centered inside the {JH_TOUCH.min}px target. No density
            mode shrinks seeker targets.
          </span>
        </div>
      </section>

      <section style={section} aria-label="Breakpoints and grid">
        <h2 style={h2}>Breakpoints And Grid</h2>
        {Object.entries(JH_BREAKPOINTS).map(([key, bp]) => (
          <p key={key} style={{ ...body, margin: `0 0 ${JH_SPACING[2]}px` }}>
            <strong>{key}</strong> · {bp.min}
            {bp.max === null ? '+' : `–${bp.max}`}px · margin {bp.margin}px · cards{' '}
            {bp.cardColumns}-up
          </p>
        ))}
        <p style={small}>
          Wizard: manuscript single column, max {JH_GRID.wizardMaxWidth}px at every width — extra
          width is breathing room, never a second task. Cards: {JH_GRID.columns}-column grid,
          gutter {JH_GRID.gutter.min}–{JH_GRID.gutter.max}px. {JH_GRID.dashboardColumns}-grid is
          dense Admin dashboards only.
        </p>
        <div
          aria-hidden="true"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${JH_GRID.columns}, 1fr)`,
            gap: JH_GRID.gutter.min,
            marginTop: JH_SPACING[4],
          }}
        >
          {Array.from({ length: JH_GRID.columns }, (_, i) => (
            <span
              key={i}
              style={{
                height: JH_SPACING[8],
                backgroundColor: palette.border,
                borderRadius: JH_SPACING[1],
              }}
            />
          ))}
        </div>
      </section>

      <section style={section} aria-label="Take and reject summary">
        <h2 style={h2}>Take / Reject — Six Systems</h2>
        <p style={body}>
          <strong>Take:</strong> Apple HIG usability/accessibility first; Material breakpoints,
          48px targets, brand/plain type split; Fluent two-layer tokens and one primary action;
          Carbon 4-column backbone and short ramp; Atlassian spacing bands and rem reflow; Ant
          restraint and 8/16/24 proximity tiers.
        </p>
        <p style={body}>
          <strong>Reject:</strong> enterprise 14px body default, 16/24-column seeker grids,
          density-by-default, sentence-case headings, system font stacks, two-pane seeker
          layouts, fixed design boards, color-alone status, sage-on-orange pairing.
        </p>
        <p style={small}>
          Legacy token collision (phased fix, DESIGN.md §3.8):{' '}
          {JH_LEGACY_TOKEN_COLLISIONS.map((c) => c.name).join(' and ')} are defined by both the
          Storybook preview (theme.ts) and theme packs (jh-theme.ts) with different values. Never
          rely on --jh-secondary for hue or meaning.
        </p>
      </section>
    </div>
  );
};

const meta = {
  title: 'Foundations/Design Specification',
  component: DesignSpecificationPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      page: () => <DesignSpecificationPage mode="light" />,
    },
  },
  args: {
    mode: 'light',
  },
} satisfies Meta<typeof DesignSpecificationPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DesignSpecificationDocs: Story = {
  render: function Render() {
    const [{ theme: globalTheme }] = useGlobals();
    const mode: ThemeMode = globalTheme === 'dark' ? 'dark' : 'light';

    return <DesignSpecificationPage mode={mode} />;
  },
};
