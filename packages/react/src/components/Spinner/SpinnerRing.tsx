import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Spinner.module.css';

/**
 * The spinning ring on its own, with no label. Shared by Spinner and by Button's
 * loading state. Not exported from the package.
 */
export function SpinnerRing({ className }: { className?: string }) {
  return <span className={cx(styles.ring, className)} aria-hidden="true" />;
}
