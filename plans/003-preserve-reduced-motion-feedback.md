# 003 — Preserve useful feedback under reduced motion

- **Status**: DONE
- **Commit**: e84a3d5
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 2 files, a consolidated CSS rule and four class updates

## Problem

`src/styles.css:150-168` and `src/styles.css:260-267` contain duplicate
`prefers-reduced-motion` rules. Both globally force every CSS transition to
`0.01ms`, including useful color and opacity feedback. The first block also
targets `.home-hero-slide`, a class the rendered slideshow does not use:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .home-hero-slide {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .home-hero-slide:not(:first-child) {
    display: none;
  }
}
```

The homepage slideshow is handled by Motion, not these CSS classes. Several
admin dashboard cards also have hover translations that currently rely on the
global transition reset:

```tsx
className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
```

This reset makes useful transition feedback disappear, while the admin cards'
movement still occurs as an abrupt change.

## Target

Keep one reduced-motion rule in `src/styles.css`. Continue to suppress CSS
keyframe animations and disable smooth scrolling, but do not globally override
`transition-duration`. This preserves short CSS transitions that communicate
color, opacity, and state changes:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto !important;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

Remove the duplicate block and the obsolete `.home-hero-slide` selectors.
Before removing the global transition reset, gate the four admin dashboard
card translations at `src/routes/admin/index.tsx:17,22,27,32` with
`motion-safe:hover:-translate-y-1`. Keep their hover shadow feedback available.
The public-page movement is gated in plan 002, and the homepage slideshow is
handled in plan 001.

## Repo conventions to follow

- `src/routes/services.tsx:66` uses `motion-safe:` for a hover translation
  while leaving border and shadow feedback available. Use that approach for
  admin-card movement.
- Motion components already use `useReducedMotion()` to branch movement;
  preserve those component-level decisions.
- Keep the reduced-motion policy in `src/styles.css`; do not introduce a
  second global motion stylesheet or dependency.

## Steps

1. Confirm plans 001 and 002 are complete. They handle the homepage slideshow
   and public-page hover movement before the global transition reset is
   removed.
2. In `src/routes/admin/index.tsx`, change all four admin-card
   `hover:-translate-y-1` classes to `motion-safe:hover:-translate-y-1`.
   Preserve the existing `hover:shadow-md`.
3. In `src/styles.css`, consolidate the two reduced-motion media queries into
   one. Keep the keyframe-duration and iteration-count rules and
   `scroll-behavior: auto`; remove the global `transition-duration` override.
4. Remove the obsolete `.home-hero-slide` and
   `.home-hero-slide:not(:first-child)` selectors from the reduced-motion
   block. Do not remove unrelated slideshow styles or keyframes.
5. Verify the relevant Tailwind UI transitions still behave as intended:
   reduced-motion users should retain short color/opacity and state feedback,
   while keyframe animations remain suppressed.

## Boundaries

- Do NOT remove the reduced-motion preference handling for CSS keyframe
  animations or smooth scrolling.
- Do NOT change dialog, menu, tooltip, accordion, or other component
  animations beyond the global rule specified above.
- Do NOT change admin card shadows, structure, or non-motion styling.
- Do NOT edit files outside `src/styles.css` and `src/routes/admin/index.tsx`.
- If plans 001 and 002 are incomplete, or the cited CSS/classes have drifted,
  stop and report instead of removing the global transition reset.

## Verification

- **Mechanical**: Run `npm run test` and `npm run build`; both must pass.
- **Feel check**: Emulate `prefers-reduced-motion: reduce` in the browser.
  Confirm admin cards no longer translate on hover, but their shadow feedback
  remains. Confirm a button's color/opacity transition and an accordion's
  state feedback remain visible, while CSS keyframe effects are reduced and
  smooth scrolling is disabled.
- **Done when**: There is one reduced-motion CSS block, no universal
  `transition-duration` override, useful short state transitions remain, and
  movement is explicitly gated in the affected public and admin hover
  interactions.
