---
'@jamesjholee/calibrated-react': minor
'@jamesjholee/calibrated-tokens': minor
---

Add the Alert component and a `success` Badge variant, with `--ds-color-success-*` tokens.

Dark mode now also applies under a `.dark` class, and `.light` or `data-theme="light"` pins a
region to the light palette.

Fix component tokens (`--ds-button-radius` and the others) being ignored when set on `:root`
or an ancestor. Add `--ds-button-border-width`, `--ds-button-text-transform`,
`--ds-button-letter-spacing`, `--ds-button-font-stretch`, `--ds-input-border-width`,
`--ds-textarea-border-width` and `--ds-alert-radius`.
