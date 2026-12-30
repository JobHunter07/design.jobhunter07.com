# Motion Specification

## ADDED Requirements

### Requirement: One motion token scale
Durations SHALL be instant 0 / fast 120 / base 200 / slow 320 ms and
easings SHALL be the named trail-out, trail-in, gate-in,
spring-soft, spring-snappy, linear tokens. Off-token durations or
curves are defects.

#### Scenario: Component animates
- WHEN a component transitions state
- THEN it uses a named duration + easing token via --jh-motion-* / --jh-ease-*

### Requirement: Reduced motion always instant
Under `prefers-reduced-motion: reduce` or an in-app toggle, every
animation SHALL land on its final state with duration 0.

#### Scenario: Reduced-motion user reveals a match card
- WHEN the card is revealed
- THEN it is fully visible immediately, with no transition time

### Requirement: ADD-first, no CLS, iPad budget
At most one thing SHALL move per screen; only transform/opacity
SHALL animate; layout shift SHALL be 0; targets SHALL stay >=48px
and the primary action SHALL NOT move while aimed at.

#### Scenario: Fit Score changes
- WHEN the score value changes
- THEN digits roll inside reserved tabular space and nothing else shifts

### Requirement: Library verdicts
Motion, NumberFlow, and bezier-easing patterns are adopted;
affectUI, Magic UI, React Bits, Animate UI are Design-only trials;
dnd-kit is deferred until a reorder feature exists; Liquid Glass
React is rejected. Commons-Clause code SHALL NOT enter template
packs or anything sold as a kit.

#### Scenario: Commons-Clause component considered for a pack
- WHEN React Bits or Animate UI code is proposed for a template pack
- THEN it is refused and the pattern is reimplemented instead
