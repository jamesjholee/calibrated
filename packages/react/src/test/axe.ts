import axe from 'axe-core';

/**
 * Runs axe against a rendered container and returns readable violation summaries.
 * Color contrast is skipped because jsdom does not compute layout or colors;
 * contrast is checked against the tokens and in Storybook's a11y panel instead.
 */
export async function getA11yViolations(container: Element): Promise<string[]> {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  return results.violations.map((v) => `${v.id}: ${v.help}`);
}
