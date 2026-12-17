import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Skeleton.module.css';

export type SkeletonShape = 'text' | 'rect' | 'circle';

export interface SkeletonProps extends Omit<
  React.ComponentPropsWithoutRef<'span'>,
  'children'
> {
  /**
   * `text` is one line that follows the surrounding font size. `rect` is a block
   * and `circle` an avatar; give them a size with `width` and `height`.
   */
  shape?: SkeletonShape;
  /** A CSS length, or a number of pixels. */
  width?: number | string;
  /** A CSS length, or a number of pixels. */
  height?: number | string;
  /** For `text`: how many lines to draw. The last one is shorter. */
  lines?: number;
}

/**
 * A placeholder in the shape of content that is still loading.
 *
 * It is decorative and hidden from assistive technology. Announce the loading
 * state on the region that is loading: set `aria-busy="true"` on it, and give
 * screen reader users a text alternative such as a visually hidden "Loading".
 */
export const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  function Skeleton(
    { shape = 'text', width, height, lines = 1, className, style, ...props },
    ref,
  ) {
    const size = { width, height, ...style };

    if (shape === 'text' && lines > 1) {
      return (
        <span
          ref={ref}
          aria-hidden="true"
          className={cx(styles.lines, className)}
          style={{ width, ...style }}
          {...props}
        >
          {Array.from({ length: lines }, (_, index) => (
            <span
              key={index}
              className={cx(styles.root, styles.text)}
              style={{ height }}
            />
          ))}
        </span>
      );
    }

    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cx(styles.root, styles[shape], className)}
        style={size}
        {...props}
      />
    );
  },
);
