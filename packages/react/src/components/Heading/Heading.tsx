import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Heading.module.css';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

const defaultSize: Record<HeadingLevel, HeadingSize> = {
  1: '2xl',
  2: 'xl',
  3: 'lg',
  4: 'md',
  5: 'sm',
  6: 'xs',
};

const sizeClass: Record<HeadingSize, string | undefined> = {
  xs: styles.xs,
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
  '2xl': styles.xxl,
};

export interface HeadingProps extends React.ComponentPropsWithoutRef<'h1'> {
  /** The semantic level, which sets the tag (`h1` to `h6`). Follow the document outline. */
  level: HeadingLevel;
  /** The visual size. Defaults to a size that matches the level. */
  size?: HeadingSize;
}

/**
 * A heading whose semantic level and visual size are set separately, so the
 * document outline stays correct whatever the design calls for.
 */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  function Heading({ level, size = defaultSize[level], className, ...props }, ref) {
    const Tag = `h${level}` as const;
    return (
      <Tag ref={ref} className={cx(styles.root, sizeClass[size], className)} {...props} />
    );
  },
);
