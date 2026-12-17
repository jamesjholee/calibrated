---
'@jamesjholee/calibrated-react': minor
---

Add `Spinner` and `Skeleton`. `Spinner` is a status region with a `label` for screen readers and a `size`; Button's `loading` state now draws the same ring from one shared implementation. `Skeleton` is a decorative placeholder with `shape`, `width`, `height` and `lines`. With reduced motion, the spinner fades in place and no longer turns (in Button too, where it used to turn slowly), and the skeleton stays still. New component tokens: `--ds-spinner-size`, `--ds-spinner-thickness`, `--ds-spinner-color`, `--ds-skeleton-bg` and `--ds-skeleton-radius`.
