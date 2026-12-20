import { renderInfographic } from './infographics';

export type InfographicSpec = {
  type: 'bars' | 'timeline' | 'gates' | 'fit' | 'compare' | 'share' | 'hero';
  title: string;
  subtitle?: string;
  data?: string;
  old?: string;
  new?: string;
  score?: string;
  caption?: string;
};

/** QA #21: code-generated infographic (SVG from data, zero neurons).
 *  Everything visual lives in design Storybook — even images (Brian). */
export function Infographic(spec: InfographicSpec) {
  return (
    <figure style={{ margin: 0, maxWidth: 860 }}>
      <div dangerouslySetInnerHTML={{ __html: renderInfographic(spec) }} />
      {spec.caption ? (
        <figcaption style={{ textAlign: 'center', color: '#5c6b60', marginTop: 8 }}>{spec.caption}</figcaption>
      ) : null}
    </figure>
  );
}
