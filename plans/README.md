# Animation improvement plans

Plans were written against commit `e84a3d5`.

| # | Plan | Severity | Status |
|---|---|---|---|
| 001 | [Respect reduced motion in the home slideshow](./001-reduced-motion-home-slideshow.md) | HIGH | DONE |
| 002 | [Shorten and gate repeated public-page hover motion](./002-shorten-public-hover-motion.md) | MEDIUM | DONE |
| 003 | [Preserve useful feedback under reduced motion](./003-preserve-reduced-motion-feedback.md) | MEDIUM | DONE |

## Recommended execution order

1. **001** — independent; fix the slideshow's reduced-motion behavior.
2. **002** — independent; shorten repeated public-page hover effects and gate
   their movement.
3. **003** — depends on both **001** and **002**. It removes the global
   transition-duration override only after affected motion has explicit
   reduced-motion handling.

All three plans are implemented and verified locally; deployment is pending.
