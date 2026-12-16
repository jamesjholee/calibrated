'use client';

import * as React from 'react';
import { Separator as BaseSeparator } from '@base-ui/react/separator';
import { cx } from '../../utils/cx';
import styles from './Separator.module.css';

export interface SeparatorProps extends Omit<
  React.ComponentPropsWithoutRef<typeof BaseSeparator>,
  'className'
> {
  className?: string;
}

/** A line that divides content, announced to screen readers as a separator. */
export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator({ className, ...props }, ref) {
    return <BaseSeparator ref={ref} className={cx(styles.root, className)} {...props} />;
  },
);
