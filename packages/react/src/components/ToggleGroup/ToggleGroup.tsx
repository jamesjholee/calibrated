'use client';

import * as React from 'react';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import { cx } from '../../utils/cx';
import styles from './ToggleGroup.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };

export type ToggleGroupSize = 'sm' | 'md' | 'lg';

export interface ToggleGroupRootProps extends WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseToggleGroup>
> {
  /** The whole group matches the heights of Button and Input. */
  size?: ToggleGroupSize;
  /** Stretches the group to its container and shares the width between items. */
  fullWidth?: boolean;
}

/**
 * A set of buttons that are each on or off. By default one item can be pressed
 * at a time; add `multiple` to allow several. `value` is always an array of the
 * pressed items' values, in both modes, and may be empty.
 *
 * Give the group a name with `aria-label` or `aria-labelledby`. The arrow keys
 * move between items, and Tab moves past the group.
 */
export const ToggleGroupRoot = React.forwardRef<HTMLDivElement, ToggleGroupRootProps>(
  function ToggleGroupRoot({ size = 'md', fullWidth = false, className, ...props }, ref) {
    return (
      <BaseToggleGroup
        ref={ref}
        className={cx(
          styles.root,
          styles[size],
          fullWidth && styles.fullWidth,
          className,
        )}
        {...props}
      />
    );
  },
);

export type ToggleGroupItemProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseToggle>
>;

/**
 * One button in the group. Its pressed state is exposed to assistive technology
 * as `aria-pressed`. An icon-only item needs an `aria-label`.
 */
export const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  function ToggleGroupItem({ className, ...props }, ref) {
    return <BaseToggle ref={ref} className={cx(styles.item, className)} {...props} />;
  },
);
