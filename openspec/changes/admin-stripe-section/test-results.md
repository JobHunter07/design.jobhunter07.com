# Test Results — Admin Stripe Section (design)

- TDD red: Cannot find module './stripeSection.js'; green: vitest
  unit stripe-section.test.ts 10/10.
- tsc --noEmit PASS; lint PASS (10 pre-existing warnings elsewhere);
  build-storybook PASS; check:harness PASS exit 0.
- 24/24 stories rendered headlessly; 16 full-page screenshots
  desktop/iPad/phone light/dark, zero horizontal overflow, no
  ligature text. Admin preview compare: same component, deliberate
  shell differences only (eyebrow, lede, preview banner, login).
- Dark-in-Admin heading defect found in compare, fixed by pinning
  data-theme="light" in Admin, regression test added there.
