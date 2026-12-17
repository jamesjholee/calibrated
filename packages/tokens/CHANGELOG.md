# @jamesjholee/calibrated-tokens

## 0.3.0

### Minor Changes

- 431dda0: Add `--ds-color-backdrop`, the scrim behind dialogs, in both themes.
- b0e8a9f: Add a warning color set in both themes (`--ds-color-warning-bg`, `-bg-hover`, `-bg-active`, `-bg-subtle`, `--ds-color-warning-fg`, `--ds-color-on-warning`) with its amber ramp, and complete the success set with a solid background (`--ds-color-success-bg`, `-bg-hover`, `-bg-active`, `--ds-color-on-success`). Add `warning` variants to `Badge` and `Alert`; the warning Alert uses a triangle icon and the polite `status` role.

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
