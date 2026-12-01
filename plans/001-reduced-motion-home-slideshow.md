# 001 — Respect reduced motion in the home slideshow

- **Status**: DONE
- **Commit**: e84a3d5
- **Severity**: HIGH
- **Category**: Accessibility
- **Estimated scope**: 1 file, a small conditional change

## Problem

The homepage slideshow in `src/routes/index.tsx:103-116` changes opacity and
scale over 1.2 seconds regardless of the visitor's motion preference:

```tsx
<motion.img
  ...
  initial={false}
  animate={{
    opacity: i === currentSlide ? 1 : 0,
    scale: i === currentSlide ? 1 : 1.02,
  }}
  transition={{
    duration: 1.2,
    ease: [0.25, 0.46, 0.45, 0.94],
  }}
/>
```

The component already reads `useReducedMotion()` into `reduce`, and disables
automatic slide advancement for reduced-motion users. Manual slide selection
still runs the scale-and-fade transition. A CSS reduced-motion rule for
`.home-hero-slide` does not apply because these rendered images do not have that
class.

## Target

Preserve the current 1.2-second scale-and-fade for normal motion. When `reduce`
is true, hold the image at scale `1` and retain only a gentle 200ms opacity
crossfade using the existing `easeOut` curve:

```tsx
animate={{
  opacity: i === currentSlide ? 1 : 0,
  scale: reduce ? 1 : i === currentSlide ? 1 : 1.02,
}}
transition={{
  duration: reduce ? 0.2 : 1.2,
  ease: reduce ? easeOut : [0.25, 0.46, 0.45, 0.94],
}}
```

Keep the existing behavior that stops automatic advancement when reduced
motion is enabled.

## Repo conventions to follow

- `src/routes/index.tsx:62` already calls `useReducedMotion()` and imports
  `easeOut` from `src/lib/motion.ts`.
- `src/lib/motion.ts:4` defines the shared easing as
  `[0.22, 1, 0.36, 1]`; reuse `easeOut` rather than adding a new curve.
- Other Motion components in `src/components/site/` branch on `reduce` to omit
  movement.

## Steps

1. In `src/routes/index.tsx`, update only the slideshow image's `animate` and
   `transition` objects to match the target above. Do not change the normal
   motion branch or the slide timer.
2. Reuse the existing `easeOut` import; do not add a second import or easing
   token.

## Boundaries

- Do NOT change slideshow timing, controls, markup, image selection, or the
  normal-motion easing and duration.
- Do NOT change the unrelated `.home-hero-slide` CSS in this plan; it is
  consolidated separately in plan 003.
- Do NOT add dependencies or new easing tokens.
- If the slideshow code differs from the excerpt, stop and report the drift
  rather than improvising.

## Verification

- **Mechanical**: Run `npm run test` and `npm run build`; both must pass.
- **Feel check**: Run the site in a browser and use DevTools Rendering to
  emulate `prefers-reduced-motion: reduce`. Manually select another hero slide:
  it should crossfade opacity over 200ms, with no scale change, and the
  slideshow should not auto-advance. Turn reduced motion off and confirm the
  existing 1.2-second scale-and-fade remains unchanged.
- **Done when**: Reduced-motion users get no slideshow scale movement, manual
  selection retains a short opacity cue, and normal-motion behavior is
  unchanged.
