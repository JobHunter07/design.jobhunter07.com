import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { SectionPreviews } from '../../components/themes-hub';
import { JH_PRESETS, type JhTheme } from '../../design/tokens/jh-theme';

function AllPresets() {
  return (
    <div style={{ display: 'grid', gap: 28, maxWidth: 860 }}>
      {Object.values(JH_PRESETS).map((preset) => (
        <div key={preset.name} style={{ display: 'grid', gap: 10 }}>
          <h2 style={{ margin: 0 }}>{preset.name}</h2>
          <SectionPreviews theme={preset} />
        </div>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Themes/Section Previews',
  parameters: {
    docs: {
      description: {
        component:
          'Per-section live previews (Header / Card / Stats & Mix / Buttons) ' +
          'for every preset, rendered from --jh-* tokens only.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

export const EveryPreset: Story = { render: () => <AllPresets /> };
export const SageTrailhead: Story = {
  render: () => <SectionPreviews theme={JH_PRESETS['sage-trailhead'] as JhTheme} />,
};
export const Dark: Story = {
  render: () => <SectionPreviews theme={JH_PRESETS.dark as JhTheme} />,
};
