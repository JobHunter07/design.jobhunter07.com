# FlipCard test results (Refs #26)

- check_flipcard red first (all contract checks FAIL), green after.
- Design harness exit 0 (docs/structure/tracking/flipcard/tsc/lint/Storybook build). Storybook iframe screenshots front/back/phone/reduced-motion: flip card present, no page errors. Motion dep added (^15.0.3, lock +4 packages only).
- Visual compare: white radius-16 card, sage/orange, Title Case; front summary vs back detail; phone auto-height. Divergence found+fixed: front empty space (added gate pills + skill chips), nested node_modules duplicate-React local artifact (removed, not in repo), upstream ref-during-render lint (effect pattern).
- Brian check named: signed-in iPad flip feel (drag vs scroll, tilt/glare) — not claimed.
