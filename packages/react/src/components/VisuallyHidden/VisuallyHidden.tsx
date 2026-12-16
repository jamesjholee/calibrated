import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './VisuallyHidden.module.css';

export type VisuallyHiddenProps = React.ComponentPropsWithoutRef<'span'>;

/** Hides content visually while keeping it available to screen readers. */
export const VisuallyHidden = React.forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
  function VisuallyHidden({ className, ...props }, ref) {
    return <span ref={ref} className={cx(styles.root, className)} {...props} />;
  },
);
