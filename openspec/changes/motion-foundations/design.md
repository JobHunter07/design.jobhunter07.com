# Design — Motion Foundations

- `src/design/tokens/motion.ts`: durations 0/120/200/320, named
  easings trail-out/trail-in/gate-in/spring-soft/spring-snappy/
  linear with cubic-bezier points, JH_SPRING soft/snappy,
  reduced-motion always-instant (`motionDuration`), iPad budget
  (transform/opacity only, 1 concurrent, CLS 0, 48px), nine-library
  verdict table with verified repos + licenses.
- `DESIGN.md` §3.7 expanded to the full Motion section.
- `src/stories/foundations/Motion.stories.tsx` (`Foundations/Motion`):
  CSS/JS interactive demos — rolling number, gate/spring card, copy
  feedback, progress, toggle, loading button, easing visualizer,
  reduced-motion toggle. Sage #446B54 / orange #C75109, DM fonts,
  Title Case, 48px targets. No new dependency.
- Tests: `motion.test.ts` (unit) asserts tokens, reduced-motion
  instant for every duration, budget, all nine verdicts/repos.
