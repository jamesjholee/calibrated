'use client';

import * as React from 'react';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { cx } from '../../utils/cx';
import styles from './Collapsible.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };

export type CollapsibleRootProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseCollapsible.Root>
>;

/**
 * Groups a trigger with the panel it shows and hides. Closed by default; use
 * `defaultOpen`, or `open` and `onOpenChange` to control it.
 */
export const CollapsibleRoot = React.forwardRef<HTMLDivElement, CollapsibleRootProps>(
  function CollapsibleRoot({ className, ...props }, ref) {
    return (
      <BaseCollapsible.Root ref={ref} className={cx(styles.root, className)} {...props} />
    );
  },
);

export type CollapsibleTriggerProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseCollapsible.Trigger>
>;

/**
 * The button that opens and closes the panel. It reports its state to assistive
 * technology as `aria-expanded`, and the chevron shows it visually.
 */
export const CollapsibleTrigger = React.forwardRef<
  HTMLButtonElement,
  CollapsibleTriggerProps
>(function CollapsibleTrigger({ className, children, ...props }, ref) {
  return (
    <BaseCollapsible.Trigger
      ref={ref}
      className={cx(styles.trigger, className)}
      {...props}
    >
      <svg
        className={styles.chevron}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 4l4 4-4 4" />
      </svg>
      <span className={styles.label}>{children}</span>
    </BaseCollapsible.Trigger>
  );
});

export type CollapsiblePanelProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseCollapsible.Panel>
>;

/**
 * The content that is shown and hidden. It is removed from the page while closed.
 * `keepMounted` keeps it in the DOM, hidden, and `hiddenUntilFound` also lets the
 * browser's find-in-page search open it.
 */
export const CollapsiblePanel = React.forwardRef<HTMLDivElement, CollapsiblePanelProps>(
  function CollapsiblePanel({ className, children, ...props }, ref) {
    return (
      <BaseCollapsible.Panel ref={ref} className={cx(styles.panel, className)} {...props}>
        <div className={styles.content}>{children}</div>
      </BaseCollapsible.Panel>
    );
  },
);
