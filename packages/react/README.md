# @jamesjholee/calibrated-react

Accessible React components for the Calibrated design system, built on
[Base UI](https://base-ui.com) and styled with CSS variables.

```bash
npm install @jamesjholee/calibrated-react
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
        <Field.Error match="typeMismatch">That does not look like an email.</Field.Error>
      </Field.Root>
      <Button type="submit">Create account</Button>
    </form>
  );
}
```

- No Tailwind, provider or build configuration required
- Light and dark themes through a `data-theme` attribute
- Re-theme by overriding `--ds-*` CSS variables
- Works with React 18 and 19, including the Next.js App Router

Documentation and source: https://github.com/jamesjholee/calibrated
