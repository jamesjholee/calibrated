/** Steps of the spacing scale that layout components accept. */
export type SpaceStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;

/** Resolves a spacing step to its CSS variable. */
export function space(step: SpaceStep): string {
  return `var(--ds-space-${step})`;
}
