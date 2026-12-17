---
'@jamesjholee/calibrated-react': minor
---

Add `Dialog`, built on Base UI's Dialog. `placement` on `Dialog.Popup` turns it into a side drawer (`right`, `left`) or a bottom sheet (`bottom`), and `size="full"` fills the screen. Focus is trapped while open and returns to the trigger on close, Escape and outside clicks close it, and a dialog without a `Dialog.Title` or `aria-label` logs an error in development.
