import * as React from 'react';
import { cx } from '../../utils/cx';
import { space, type SpaceStep } from '../../utils/space';
import styles from './Stack.module.css';

const alignValue = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
  baseline: 'baseline',
} as const;

const justifyValue = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
} as const;

export interface StackProps extends React.HTMLAttributes<HTMLElement> {
  /** The element to render. Use `ul` or `ol` when the children are list items. */
  as?: 'div' | 'section' | 'ul' | 'ol' | 'nav' | 'header' | 'footer' | 'span';
  /** Layout direction. `row` lays children out side by side. */
  direction?: 'column' | 'row';
  /** Space between children, as a step of the spacing scale. */
  gap?: SpaceStep;
  align?: keyof typeof alignValue;
  justify?: keyof typeof justifyValue;
  /** Lets children wrap onto new lines. */
  wrap?: boolean;
}

/** Lays children out in one direction with consistent spacing from the scale. */
export const Stack = React.forwardRef<HTMLElement, StackProps>(function Stack(
  {
    as: Tag = 'div',
    direction = 'column',
    gap = 4,
    align,
    justify,
    wrap = false,
    className,
    style,
    ...props
  },
  ref,
) {
  const vars = {
    '--_direction': direction,
    '--_gap': space(gap),
    '--_align': align && alignValue[align],
    '--_justify': justify && justifyValue[justify],
    '--_wrap': wrap ? 'wrap' : undefined,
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
