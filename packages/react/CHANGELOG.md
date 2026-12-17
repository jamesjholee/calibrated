# @jamesjholee/calibrated-react

## 0.3.0

### Minor Changes

- 9eff39c: Add `Collapsible` (`Collapsible.Root`, `Collapsible.Trigger`, `Collapsible.Panel`), built on Base UI's Collapsible. The trigger reports its state as `aria-expanded` and shows it with a chevron; the panel animates its height and supports `keepMounted` and `hiddenUntilFound`. New component tokens: `--ds-collapsible-trigger-padding` and `--ds-collapsible-panel-padding`.
- be9609c: Add `Dialog`, built on Base UI's Dialog. `placement` on `Dialog.Popup` turns it into a side drawer (`right`, `left`) or a bottom sheet (`bottom`), and `size="full"` fills the screen. Focus is trapped while open and returns to the trigger on close, Escape and outside clicks close it, and a dialog without a `Dialog.Title` or `aria-label` logs an error in development.
- 5502f0c: Add `Select` (`Select.Root`, `Select.Trigger`, `Select.Popup`, `Select.Item`, `Select.Group`, `Select.GroupLabel`, `Select.Separator`), built on Base UI's Select. The trigger takes `size`, `placeholder` and `fullWidth`, works inside `Field.Root` and submits with a form. The selected option is marked by a check mark and weight as well as for assistive technology. New component tokens: `--ds-select-radius` and `--ds-select-border-width` (both fall back to the Input tokens), `--ds-select-popup-radius` and `--ds-select-popup-max-height`.
- 1073051: Add `Spinner` and `Skeleton`. `Spinner` is a status region with a `label` for screen readers and a `size`; Button's `loading` state now draws the same ring from one shared implementation. `Skeleton` is a decorative placeholder with `shape`, `width`, `height` and `lines`. With reduced motion, the spinner fades in place and no longer turns (in Button too, where it used to turn slowly), and the skeleton stays still. New component tokens: `--ds-spinner-size`, `--ds-spinner-thickness`, `--ds-spinner-color`, `--ds-skeleton-bg` and `--ds-skeleton-radius`.
- 9a271f8: Add the Tabs component (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`), built on Base UI
  Tabs, with `size` and `fullWidth` on the list and horizontal or vertical orientation. The
  selected tab is marked by a bar as well as by color. New component tokens:
  `--ds-tabs-indicator-color`, `--ds-tabs-indicator-size`, `--ds-tabs-gap` and
  `--ds-tabs-panel-padding`.
- 16bc654: Add `ToggleGroup` (`ToggleGroup.Root`, `ToggleGroup.Item`), built on Base UI's ToggleGroup and Toggle. One item can be pressed at a time by default, or several with `multiple`; the pressed state is exposed as `aria-pressed` and shown by a raised, bordered surface as well as by color. The root takes `size`, `fullWidth` and `orientation`. New component tokens: `--ds-toggle-group-radius`, `--ds-toggle-group-bg` and `--ds-toggle-group-item-pressed-bg`.
- 470fcda: Add `Tooltip` (`Tooltip.Provider`, `Tooltip.Root`, `Tooltip.Trigger`, `Tooltip.Popup`, `Tooltip.createHandle`), built on Base UI's Tooltip. It opens on hover and on keyboard focus, closes on Escape, and takes `side`, `align`, `sideOffset` and `arrow` on the popup. The popup is a visual hint that is hidden from assistive technology, so the trigger keeps its own accessible name. New component tokens: `--ds-tooltip-bg`, `--ds-tooltip-fg`, `--ds-tooltip-radius` and `--ds-tooltip-max-width`.
- b825bc6: Add a `count` prop to Badge. It shows a bare number, shortens large values (1.2K, 12K, 1.2M)
  rounding down, caps at an optional `max` ("99+"), and gives screen readers the full number
  followed by the badge's children. Export the `formatCount` helper it uses.
- 6fca472: Dialog: add `backdrop` and `keepMounted` to `Dialog.Popup`, export `Dialog.createHandle` for triggers rendered outside the root, hide a dialog while another opened from inside it is on top, so a confirmation shows by itself, and let content placed straight in the popup scroll.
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
