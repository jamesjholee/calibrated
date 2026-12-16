// Fails the build when index.ts references a CSS variable that tokens.css does not define,
// or when a themed token is defined for light but not for dark.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/tokens.css', import.meta.url), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);
const ts = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');

const defined = (block) => [...block.matchAll(/(--ds-[\w-]+)\s*:/g)].map((m) => m[1]);
const all = new Set();
const dark = new Set();
for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const isDark = selector.includes("[data-theme='dark']");
  for (const name of defined(body)) (isDark ? dark : all).add(name);
}

const errors = [];
for (const [, name] of ts.matchAll(/v\('([\w-]+)'\)/g)) {
  if (!all.has(`--ds-${name}`))
    errors.push(`index.ts uses --ds-${name}, not in tokens.css`);
}
for (const name of all) {
  if (/^--ds-(color|shadow)-/.test(name) && !dark.has(name)) {
    errors.push(`${name} has no dark theme value`);
  }
}
for (const name of dark) {
  if (!all.has(name)) errors.push(`${name} is only defined for the dark theme`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`tokens in sync (${all.size} variables, ${dark.size} themed)`);
