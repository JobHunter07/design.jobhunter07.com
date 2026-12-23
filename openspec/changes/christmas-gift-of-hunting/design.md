# Design — Give the Gift of Hunting (themes#7)

Tokens (--jh-* model, radius 20, comfortable, DM Serif + DM Sans /
serif-sans in Storybook):

| token | hex | role |
|---|---|---|
| canvas | #F7FAF5 | snow |
| card | #FFFFFF | snow white |
| recessed | #E3EFE2 | pale pine |
| border | #A9C6AE | sage border |
| ink | #10231A | deep pine |
| muted | #3F5A48 | pine-sage |
| cta | #B84A06 | orange-gold (burnt orange) |
| secondary | #2F5D50 | pine teal |
| sage | #2E6B45 | pine green |
| ochre | #8A5A00 | gold |
| plum | #7A2E35 | cranberry |

Snow motif: CSS radial-gradient dot field (sage + gold dots) on the
preset card, `aria-hidden`, no images, no animation.

Measured WCAG ratios: ink/canvas 15.62, ink/card 16.44, ink/recessed 13.87,
muted/canvas 7.21, muted/card 7.59 (body, all >= 4.5); cta/card 5.22,
secondary/card 7.49, sage/card 6.35, ochre/card 5.93, plum/card 9.25
(UI, all >= 3 — in fact all >= 4.5, incl. white text on the CTA at 5.22).
