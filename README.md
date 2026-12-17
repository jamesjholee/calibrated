# Calibrated

A React and TypeScript design system built on [Base UI](https://base-ui.com). Calibrated ships
accessible components, a three-tier token system, and light and dark themes, in a package any
React app can install without extra build configuration.

**[Live Storybook](https://calibrated.jamesjholee.com)**

> Status: early. Forms, content, layout and the first interactive components are complete. See
> the component list and the roadmap below.

## Packages

| Package                          | What it is                                            |
| -------------------------------- | ----------------------------------------------------- |
| `@jamesjholee/calibrated-react`  | React components with compiled CSS                    |
| `@jamesjholee/calibrated-tokens` | Design tokens as CSS variables and typed constants    |
| `apps/docs`                      | Storybook: component docs, playground and token pages |

## Components

| Group      | Components                                             |
| ---------- | ------------------------------------------------------ |
| Actions    | `Button`, `ButtonLink`, `Link`, `ToggleGroup`          |
| Forms      | `Field`, `Input`, `Textarea`, `Select`                 |
| Overlays   | `Dialog` (with drawer and sheet placements), `Tooltip` |
| Disclosure | `Tabs`, `Collapsible`                                  |
| Feedback   | `Alert`, `Badge`, `Spinner`, `Skeleton`                |
| Content    | `Card`, `Heading`, `Text`, `Separator`                 |
| Layout     | `Stack`, `Grid`, `Container`                           |
| Utilities  | `SkipLink`, `VisuallyHidden`, `formatCount`            |

Compound components are namespaces whose parts mirror Base UI: `Dialog.Root`, `Dialog.Popup`,
`Tabs.List`, `Select.Item` and so on. Every component has a page in Storybook with each variant
and state.

## Usage

```bash
pnpm add @jamesjholee/calibrated-react
```

```tsx
import { Button, Field, Input } from '@jamesjholee/calibrated-react';
import '@jamesjholee/calibrated-react/styles.css';

export function SignUp() {
  return (
    <form>
      <Field.Root name="email" validationMode="onBlur">
        <Field.Label>Email</Field.Label>
        <Input type="email" required />
        <Field.Description>We only use this for receipts.</Field.Description>
        <Field.Error match="typeMismatch">That does not look like an email.</Field.Error>
      </Field.Root>
      <Button type="submit">Create account</Button>
    </form>
  );
}
```

### Theming

Dark mode is a `data-theme="dark"` attribute or a `dark` class, whichever your app already
uses. Brand changes are CSS variable overrides. There is no theme provider and no JavaScript
involved.

```html
<html data-theme="dark"></html>
<!-- or -->
<html class="dark"></html>
```

```css
:root {
  --ds-color-accent-bg: #0f766e;
  --ds-color-accent-bg-hover: #115e59;
  --ds-button-radius: 9999px;
  --ds-button-text-transform: uppercase;
}
```

Overrides can be scoped. Set tokens on any element to restyle only what is inside it, for
example a form that sits on a colored section. Add `class="light"` or `data-theme="light"` to
pin a region to the light palette inside a dark page.

```css
.contact-section {
  --ds-color-bg-surface: #ffffff;
  --ds-color-border-strong: #ffffff;
  --ds-color-focus-ring: #f0b012;
}
```

The "Examples / Custom theme" story in Storybook restyles the whole library this way.

## Architecture

```
packages/tokens   CSS variables (source of truth) + typed TS references
      │
packages/react    Base UI behavior + CSS Modules styled only with tokens
      │
apps/docs         Storybook, reading component source directly
```

**Tokens come in three tiers.** Primitives are raw values (`--ds-blue-600`). Semantic tokens
give them a role (`--ds-color-accent-bg`) and are the only tier that changes between themes.
Component tokens (`--ds-button-radius`) exist only where a component needs its own knob.
Components never reference primitives.

**Behavior comes from Base UI, styling is ours.** Base UI handles focus management, keyboard
interaction and ARIA wiring. Each Calibrated component wraps a Base UI part, applies CSS Modules
classes, and styles states through Base UI's data attributes (`[data-disabled]`,
`[data-invalid]`).

## Decisions

- **Base UI over Radix and React Aria.** Base UI is the actively developed successor to Radix
  with a similar composition model, so the patterns transfer. React Aria is stronger on
  internationalization but needs more code per component.
- **CSS Modules over Tailwind.** A shared package authored in Tailwind pushes a build step or a
  preset onto every consumer. Compiled CSS driven by variables works in any app, with no
  runtime cost.
- **Links are not buttons.** Base UI's Button enforces `role="button"`, so navigation uses
  `ButtonLink`, a real `<a>` that shares the button styles.
- **One file per module in the build.** `preserveModules` keeps tree-shaking exact and lets each
  interactive component keep its own `"use client"` directive, so the package works in the
  Next.js App Router. Compound parts are namespace exports (`Field.Root`) for the same reason.
- **Input borders use the strong border token.** Form control boundaries need 3:1 contrast
  (WCAG 1.4.11), which the default border color does not meet.

## Development

Requires Node 20+ and pnpm 10.

```bash
pnpm install
pnpm storybook      # docs and playground at http://localhost:6006
pnpm build          # build tokens and components
pnpm test           # unit and accessibility tests
pnpm typecheck
pnpm lint
pnpm changeset      # describe a change for the next release
```

Conventions for adding a component are in [CONTRIBUTING.md](./CONTRIBUTING.md).

### Consuming app setup

Base UI renders popups in portals. Add this to the app's root element so they stack above the
page correctly:

```css
#root {
  isolation: isolate;
}
```

## Roadmap

- [x] Monorepo, build and tokens with light and dark themes
- [x] Button, ButtonLink, Field, Input
- [x] Storybook with theme toggle and token pages
- [x] CI, Changesets and release workflow
- [x] First npm release (0.1.0)
- [x] Content and layout: Textarea, Badge, Card, Separator, Link, SkipLink, Heading, Text,
      Container, Stack, Grid
- [x] Alert, scoped theming and class-based dark mode
- [x] Interactive components (0.3.0): Tabs, Dialog with drawer placements, Tooltip, Select,
      ToggleGroup, Collapsible, Spinner, Skeleton, plus warning colors
- [ ] Form controls: Checkbox, Radio, Switch
- [ ] Overlays: AlertDialog, Popover, Menu
- [ ] Composites: Accordion, Toast, Combobox

## License

MIT
