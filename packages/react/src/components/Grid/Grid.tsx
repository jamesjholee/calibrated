import * as React from 'react';
import { cx } from '../../utils/cx';
import { space, type SpaceStep } from '../../utils/space';
import styles from './Grid.module.css';

export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  /** The element to render. Use `ul` or `ol` when the children are list items. */
  as?: 'div' | 'section' | 'ul' | 'ol';
  /** A fixed number of equal columns. Ignored when `minItemWidth` is set. */
  columns?: number;
  /**
   * Makes the grid responsive without breakpoints: it fits as many columns of at
   * least this width as the container allows. Accepts any CSS length.
   */
  minItemWidth?: string;
  /** Space between items, as a step of the spacing scale. */
  gap?: SpaceStep;
}

/** A grid of equal columns, either a fixed count or as many as fit. */
export const Grid = React.forwardRef<HTMLElement, GridProps>(function Grid(
  { as: Tag = 'div', columns = 1, minItemWidth, gap = 4, className, style, ...props },
  ref,
) {
  const vars = {
    '--_gap': space(gap),
    '--_columns': minItemWidth
      ? `repeat(auto-fill, minmax(min(${minItemWidth}, 100%), 1fr))`
      : `repeat(${columns}, minmax(0, 1fr))`,
  } as React.CSSProperties;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cx(styles.root, className)}
      style={{ ...vars, ...style }}
      {...props}
    />
  );
});
