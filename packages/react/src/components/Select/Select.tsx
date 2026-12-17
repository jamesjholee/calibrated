'use client';

import * as React from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
import { cx } from '../../utils/cx';
import styles from './Select.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };
type PositionerProps = React.ComponentPropsWithoutRef<typeof BaseSelect.Positioner>;

export type SelectRootProps<Value = string> = React.ComponentProps<
  typeof BaseSelect.Root<Value>
>;

/**
 * Groups the parts of a select and holds its value. Pass `items` (a list of
 * `{ value, label }`, or a `{ value: label }` record) so the trigger can show the
 * selected item's label, not its raw value. Works inside `Field.Root`, and
 * submits with a form through `name`.
 */
export const SelectRoot = BaseSelect.Root;

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectTriggerProps extends WithStringClassName<
  Omit<React.ComponentPropsWithoutRef<typeof BaseSelect.Trigger>, 'children'>
> {
  /** Matches the heights of Button and Input. */
  size?: SelectSize;
  /** Shown while nothing is selected. */
  placeholder?: React.ReactNode;
  /** Stretches the trigger to the width of its container. */
  fullWidth?: boolean;
  /** Formats the selected value. Defaults to the item's label from `items`. */
  children?: (value: unknown) => React.ReactNode;
}

/**
 * The button that shows the current value and opens the list. It needs a name:
 * put it in a `Field.Root` with a `Field.Label`, or pass `aria-label`.
 */
export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger(
    { size = 'md', placeholder, fullWidth = false, className, children, ...props },
    ref,
  ) {
    return (
      <BaseSelect.Trigger
        ref={ref}
        className={cx(
          styles.trigger,
          styles[size],
          fullWidth && styles.fullWidth,
          className,
        )}
        {...props}
      >
        <BaseSelect.Value className={styles.value} placeholder={placeholder}>
          {children}
        </BaseSelect.Value>
        <BaseSelect.Icon className={styles.icon}>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
    );
  },
);

export interface SelectPopupProps extends WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseSelect.Popup>
> {
  /** Which side of the trigger the list opens on. Flips when there is no room. */
  side?: PositionerProps['side'];
  /** How to align the list along that side. */
  align?: PositionerProps['align'];
  /** Gap between the trigger and the list, in pixels. */
  sideOffset?: PositionerProps['sideOffset'];
}

/**
 * The list of options. It renders its own portal and positioning layer, is at
 * least as wide as the trigger, and scrolls when it is long.
 */
export const SelectPopup = React.forwardRef<HTMLDivElement, SelectPopupProps>(
  function SelectPopup(
    { side = 'bottom', align = 'start', sideOffset = 4, className, children, ...props },
    ref,
  ) {
    return (
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          className={styles.positioner}
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignItemWithTrigger={false}
        >
          <BaseSelect.Popup ref={ref} className={cx(styles.popup, className)} {...props}>
            <BaseSelect.List>{children}</BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    );
  },
);

export type SelectItemProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseSelect.Item>
>;

/** One option. The selected one shows a check mark. */
export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  function SelectItem({ className, children, ...props }, ref) {
    return (
      <BaseSelect.Item ref={ref} className={cx(styles.item, className)} {...props}>
        <BaseSelect.ItemIndicator className={styles.itemIndicator}>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </BaseSelect.ItemIndicator>
        <BaseSelect.ItemText className={styles.itemText}>{children}</BaseSelect.ItemText>
      </BaseSelect.Item>
    );
  },
);

export type SelectGroupProps = React.ComponentPropsWithoutRef<typeof BaseSelect.Group>;

/** Groups related options under a `Select.GroupLabel`. */
export const SelectGroup = BaseSelect.Group;

export type SelectGroupLabelProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseSelect.GroupLabel>
>;

/** The heading of a group. It names the group for assistive technology. */
export const SelectGroupLabel = React.forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  function SelectGroupLabel({ className, ...props }, ref) {
    return (
      <BaseSelect.GroupLabel
        ref={ref}
        className={cx(styles.groupLabel, className)}
        {...props}
      />
    );
  },
);

export type SelectSeparatorProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseSelect.Separator>
>;

/** A line between groups of options. */
export const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator({ className, ...props }, ref) {
    return (
      <BaseSelect.Separator
        ref={ref}
        className={cx(styles.separator, className)}
        {...props}
      />
    );
  },
);
