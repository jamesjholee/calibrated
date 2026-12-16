// Fails the build when index.ts references a CSS variable that tokens.css does not define,
// or when a semantic token is defined for light but not for dark.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/tokens.css', import.meta.url), 'utf8');
const ts = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');

// Split on the dark theme rule itself, not on mentions of the selector in comments.
const [light = '', dark = ''] = css.split(/^\[data-theme='dark'\]\s*\{/m);
const defined = (block) =>
  new Set([...block.matchAll(/(--ds-[\w-]+)\s*:/g)].map((m) => m[1]));
const lightVars = defined(light);
const darkVars = defined(dark);

const errors = [];
for (const [, name] of ts.matchAll(/v\('([\w-]+)'\)/g)) {
  if (!lightVars.has(`--ds-${name}`))
    errors.push(`index.ts uses --ds-${name}, not in tokens.css`);
}
for (const name of lightVars) {
  if (/^--ds-(color|shadow)-/.test(name) && !darkVars.has(name)) {
    errors.push(`${name} has no dark theme value`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`tokens in sync (${lightVars.size} variables)`);
