import * as React from 'react';
import { cx } from '../../utils/cx';
import { VisuallyHidden } from '../VisuallyHidden';
import { SpinnerRing } from './SpinnerRing';
import styles from './Spinner.module.css';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends Omit<
  React.ComponentPropsWithoutRef<'span'>,
  'children'
> {
  /** 16, 24 or 40 pixels. */
  size?: SpinnerSize;
  /**
   * What is loading, announced to screen readers. Translate it with the rest of
   * your interface, and make it specific where you can: "Loading steps".
   */
  label?: string;
}

/**
 * Shows that something is in progress when its duration is unknown. It takes the
 * color of the surrounding text.
 *
 * It is a status region, so its label is announced when it appears. For a button
 * that is busy, use Button's `loading` prop, which draws the same ring.
 */
export const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = 'md', label = 'Loading', className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      role="status"
      className={cx(styles.root, styles[size], className)}
      {...props}
    >
      <SpinnerRing />
      <VisuallyHidden>{label}</VisuallyHidden>
    </span>
  );
});
