# Test Results — Give the Gift of Hunting (themes#7)

`playwright/themes-section.spec.ts` gift test + every-preset list. After: Playwright 6/6, `tsc --noEmit` clean, lint 0 errors (1 pre-existing warning), check:docs + check:structure + build-storybook green; built index contains `themes-presets--give-the-gift-of-hunting`.

Measured WCAG ratios: ink/canvas 15.62, ink/card 16.44, ink/recessed 13.87,
muted/canvas 7.21, muted/card 7.59 (body, all >= 4.5); cta/card 5.22,
secondary/card 7.49, sage/card 6.35, ochre/card 5.93, plum/card 9.25
(UI, all >= 3 — in fact all >= 4.5, incl. white text on the CTA at 5.22).

Opt-in proof: default preset unchanged, signed-out public theme
unchanged, gallery/story default selection is not the gift preset;
applying it is an explicit user/agent action only.

Live E2E: recorded on themes#7 after deploy (curl/API + Playwright).
Brian iPad check: signed-in apply + look — his tap, not claimed here.
