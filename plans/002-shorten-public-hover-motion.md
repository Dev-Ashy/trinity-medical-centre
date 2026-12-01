# 002 — Shorten and gate repeated public-page hover motion

- **Status**: DONE
- **Commit**: e84a3d5
- **Severity**: MEDIUM
- **Category**: Easing & duration; Accessibility
- **Estimated scope**: 4 files, approximately 15 class updates

## Problem

Repeated public-page hover effects use slow durations and, in several places,
animate width or use broad `transition-all`:

`src/components/site/site-header.tsx:73`:

```tsx
<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-tmc-gold transition-all duration-300 group-hover:w-full" />
```

`src/routes/index.tsx:351,355,476`:

```tsx
className="size-4 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tmc-gold"
```

```tsx
className="absolute inset-x-0 top-0 h-px scale-x-0 bg-tmc-gold transition-transform duration-500 group-hover:scale-x-100"
```

```tsx
className="h-full w-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.06]"
```

The homepage also has smaller 300ms arrow translations and a CTA scale hover
at `src/routes/index.tsx:184,298,325,447,517`.

The gallery repeats the 800ms image zoom and has slow overlays/action feedback
at `src/routes/gallery.tsx:153,167,172,175`. The about-page facility cards use
an 800ms image zoom and 500ms overlay at `src/routes/about.tsx:118,127`. The
homepage gallery preview also fades its overlay over 500ms at
`src/routes/index.tsx:484`.
These interactions are encountered repeatedly, so their response feels
sluggish rather than deliberate.

## Target

Use the existing public-site motion convention: 150ms and the project's
confident deceleration curve
`cubic-bezier(0.22, 1, 0.36, 1)`. Do not add a new easing token.

Apply these exact outcomes:

1. **Header underline** (`site-header.tsx:73`): keep it full width, animate
   `scale-x-0` to `scale-x-100` from `origin-left`, and use
   `transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]`.
   Gate the hover scale with `motion-safe:group-hover:...`.
2. **Homepage icons and service rule** (`index.tsx:184,298,325,351,355,447`):
   retain their existing subtle offsets, but use 150ms transitions with the
   same curve. Gate every translate/scale change with `motion-safe:`. Replace
   the service icon's `transition-all` with a transition limited to `translate`
   and `color`. Replace the service rule's 500ms duration with 150ms.
3. **Homepage CTA** (`index.tsx:517`): preserve its existing `1.02` hover
   scale and gate it with `motion-safe:hover:scale-[1.02]`; use a 150ms
   transform transition with the shared curve.
4. **Facility images** (`index.tsx:476`, `gallery.tsx:153`,
   `about.tsx:118`): reduce image zoom from `1.05`/`1.06` to `1.03`, use a
   150ms transform transition with the shared curve, and gate zoom with
   `motion-safe:group-hover:scale-[1.03]`.
5. **Overlays and gallery action** (`index.tsx:484`, `gallery.tsx:167,172`,
   `about.tsx:127`): use 150ms opacity transitions. Keep opacity feedback
   available with reduced motion. On the gallery action, apply its initial
   `translate-y-2` and hover return to `translate-y-0` only under
   `motion-safe:` so reduced-motion users see it in place.
6. **Gallery action button** (`gallery.tsx:175`): replace `transition-all` with
   transitions limited to `background-color` and `box-shadow`, using 150ms and
   the shared curve.

Use Tailwind arbitrary easing as already used by the services card in
`src/routes/services.tsx:66`:

```tsx
duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
```

## Repo conventions to follow

- `src/routes/services.tsx:66` already uses 150ms, the shared curve, and
  `motion-safe:` for hover movement. Follow this pattern.
- `src/lib/motion.ts:4` defines the same curve as `easeOut` for Motion
  components. These targets are Tailwind class transitions, so reuse its
  numeric curve directly rather than adding a second token.
- Prefer transitions for `transform`, `opacity`, and specific color/shadow
  properties; do not introduce `transition-all`.

## Steps

1. In `src/components/site/site-header.tsx`, replace the underline's width
   transition with the target scale transition. Keep its absolute positioning
   and visual thickness.
2. In `src/routes/index.tsx`, shorten the listed arrow, service-rule, and image
   hover transitions, including the preview overlay at line 484. Set arrow
   transitions to `transition-[translate] duration-150
   ease-[cubic-bezier(0.22,1,0.36,1)]`; retain their existing offsets
   (`translate-x-0.5`, `translate-x-1`, and the paired
   `-translate-y-0.5`/`translate-x-0.5`). Gate every translate or scale hover
   with `motion-safe:`. Keep the existing transform distances except for the
   facility image zoom, which must become `1.03`.
3. In `src/routes/gallery.tsx`, use the target image zoom and shorten overlay,
   action, and action-button transitions. Keep opacity available in reduced
   motion; gate only the action's translate movement.
4. In `src/routes/about.tsx`, use the target image zoom and shorten its
   overlay's opacity transition.
5. Search the four files for the affected 300–800ms hover transitions and
   confirm each listed interaction now meets the target. Do not change
   unrelated entrance, scroll-linked, or carousel motion.

## Boundaries

- Do NOT change scroll-linked gallery motion, page entrance/reveal motion,
  slideshow timing, content, markup, or image assets.
- Do NOT change hover colors or existing movement distances, except the
  facility image zoom reduction specified above.
- Do NOT edit `willChange` handling; that is a separate, unselected finding.
- Do NOT add dependencies or new easing tokens.
- If the cited class differs from the excerpt, stop and report the drift rather
  than improvising.

## Verification

- **Mechanical**: Run `npm run test` and `npm run build`; both must pass.
- **Feel check**: In a browser, hover the header links, homepage cards, gallery
  cards, and about-page facility cards. Confirm each hover responds within
  150ms, the image zoom is subtle rather than a slow push-in, and no element
  shifts layout. Emulate `prefers-reduced-motion: reduce`: image and icon
  transforms must not run, while opacity feedback remains. Check a touch
  viewport to ensure hover states do not stick after tapping.
- **Slow-motion check**: Use the DevTools Animations panel at 10% playback.
  Confirm the underline scales from its left edge and the image uses a
  transform rather than width/height changes.
- **Done when**: All cited repeated hover effects meet the 150ms target, use
  the shared curve, and suppress movement under reduced motion without
  removing opacity feedback.
