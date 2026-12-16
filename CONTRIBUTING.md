# Component conventions

Every component follows the same rules, so the library reads as one system. Button and Field
are the reference implementations.

## Files

One folder per component in `packages/react/src/components`:

```
Button/
├─ Button.tsx            implementation
├─ Button.module.css     styles, tokens only
├─ Button.stories.tsx    one story per variant and state
├─ Button.test.tsx       behavior and accessibility tests
└─ index.ts              public exports
```

Export the component from `packages/react/src/index.ts`.

## Props

- Accept `className` and merge it last with `cx`.
- Forward the ref with `React.forwardRef` (React 18 is still supported).
- Spread remaining props onto the underlying element.
- Export a `ComponentNameProps` type.

## Variants

Use the shared vocabulary. Do not invent synonyms.

| Prop      | Values                                         |
| --------- | ---------------------------------------------- |
| `variant` | `primary` `secondary` `ghost` `danger`         |
| `size`    | `sm` `md` `lg` (maps to control height tokens) |

Map variants to classes with `cva`. Variant classes set private custom properties (`--_bg`,
`--_fg`) and the root class consumes them, so states are written once.

## Composition

Multi-part components are compound and mirror Base UI's part names: `Dialog.Root`,
`Dialog.Trigger`, `Dialog.Popup`. Define each part as its own export, list them in
`index.parts.ts`, and re-export with `export * as Dialog from './index.parts'`.

## Styling

- Reference semantic tokens only. No raw colors, sizes or durations in component CSS.
- Style states from Base UI data attributes (`[data-disabled]`, `[data-open]`,
  `[data-invalid]`), not from classes toggled in JavaScript.
- Every interactive element has a visible `:focus-visible` ring using `--ds-color-focus-ring`.
- Wrap hover styles in `@media (hover: hover)`.
- Respect `prefers-reduced-motion`.
- Component-level tokens use the public `--ds-<component>-*` prefix. Read them with a fallback,
  `var(--ds-button-radius, var(--ds-radius-md))`, and never declare them in component CSS. A
  declaration on the component would override the value a consumer sets on `:root` or an
  ancestor.
- Private working variables use `--_name`.

## Client boundary

Files that render Base UI components or use hooks start with `'use client'`. Purely
presentational components (Badge, Card, Text, Stack and the like) leave it out, so they render
as server components. Keep plain
helpers (such as `buttonVariants`) in separate files without the directive so server
components can import them.

## Definition of done

- [ ] Implementation follows the rules above
- [ ] Stories cover every variant and state, plus a playground
- [ ] Tests cover behavior, keyboard use and an axe check
- [ ] Checked with keyboard only, in both themes
- [ ] `pnpm typecheck`, `pnpm lint` and `pnpm test` pass
