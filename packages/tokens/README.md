# @jamesjholee/calibrated-tokens

Design tokens for the Calibrated design system, as CSS variables and typed constants.

```bash
npm install @jamesjholee/calibrated-tokens
```

```css
@import '@jamesjholee/calibrated-tokens/tokens.css';

.card {
  background: var(--ds-color-bg-surface);
  border-radius: var(--ds-radius-lg);
}
```

```ts
import { color, space } from '@jamesjholee/calibrated-tokens';

const style = { color: color.fg.muted, padding: space[4] };
```

Light values live on `:root` and dark values on `[data-theme='dark']`.

You do not need this package to use `@jamesjholee/calibrated-react`, which bundles the tokens
into its stylesheet. Install it when you want the tokens on their own.

Documentation and source: https://github.com/jamesjholee/calibrated
