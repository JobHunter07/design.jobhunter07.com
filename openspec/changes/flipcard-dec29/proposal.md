# FlipCard Dec 29 (Refs #26)

Brian Dec 29 23:09 ET: "hunt cards" + pasted React Bits FlipCard. Implement FlipCard for Storybook Hunt FlipCard states.
Brian code first: JS+CSS (TS-CSS on TS surfaces), motion dep, front/back, axis y, flipOnClick, draggable flick spring stiffness 170 damping 20, tilt 12, glare 0.22, hoverScale 1.03, perspective 1100, radius 22, aria-pressed, keyboard Enter/Space, reduced-motion fade. Exact registry source in `assets/` (FlipCard-JS-CSS / TS-CSS / JS-TW / TS-TW JSON + extracted JS/CSS/TS).
Adapted: white card radius 16, sage #446B54 / orange #C75109, DM Serif/Sans Title Case, tilt 5 / glare 0.08 / hoverScale 1.01 (ADD rule, iPad), buttons inside back never flip (interactive guard; flip only chrome + explicit Flip button), touch drag vs scroll pan-y, focus-visible / aria-pressed / aria-label, inert hidden face, reduced-motion fade, height auto/content (no fixed 400 clipping), 48px targets. Easing trail-out cubic-bezier(0.22,1,0.36,1).
License: React Bits MIT + Commons Clause — attribution header + THIRD_PARTY_NOTICES.md, never in template packs.
