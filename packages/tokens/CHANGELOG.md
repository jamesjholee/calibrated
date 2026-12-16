# @jamesjholee/calibrated-tokens

## 0.2.0

### Minor Changes

- 895558a: Add the Alert component and a `success` Badge variant, with `--ds-color-success-*` tokens.

  Dark mode now also applies under a `.dark` class, and `.light` or `data-theme="light"` pins a
  region to the light palette.

  Fix component tokens (`--ds-button-radius` and the others) being ignored when set on `:root`
  or an ancestor. Add `--ds-button-border-width`, `--ds-button-text-transform`,
  `--ds-button-letter-spacing`, `--ds-button-font-stretch`, `--ds-input-border-width`,
  `--ds-textarea-border-width` and `--ds-alert-radius`.

- c799f3e: Add content and layout components: Textarea, Badge, Card, Separator, Link, SkipLink,
  VisuallyHidden, Heading, Text, Container, Stack and Grid.

  Add `--ds-color-accent-bg-subtle`, `--ds-color-danger-bg-subtle` and `--ds-red-900` tokens.

  Field descriptions now stay at readable contrast when the field is disabled.
