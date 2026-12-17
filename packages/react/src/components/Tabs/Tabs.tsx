'use client';

import * as React from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cx } from '../../utils/cx';
import styles from './Tabs.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };

export type TabsRootProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseTabs.Root>
>;

/**
 * Switches between related panels in the same place. Set `defaultValue` (or `value`
 * and `onValueChange`) to the `value` of the tab that starts selected.
 */
export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot(
  { className, ...props },
  ref,
) {
  return <BaseTabs.Root ref={ref} className={cx(styles.root, className)} {...props} />;
});

export interface TabsListProps extends WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseTabs.List>
> {
  /** Height and text size of the tabs. */
  size?: 'sm' | 'md' | 'lg';
  /** Stretches the tabs to share the full width equally. */
  fullWidth?: boolean;
}

/**
 * Holds the tabs. Give it an `aria-label` when no visible heading names the group.
 *
 * Arrow keys move focus between tabs, and Enter or Space selects the focused one.
 * Set `activateOnFocus` to select as focus moves, which suits panels that render
 * instantly.
 */
export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { size = 'md', fullWidth = false, className, ...props },
  ref,
) {
  return (
    <BaseTabs.List
      ref={ref}
      className={cx(styles.list, styles[size], fullWidth && styles.fullWidth, className)}
      {...props}
    />
  );
});

export type TabsTabProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseTabs.Tab>
>;

/** One tab. Its `value` must match the `value` of the panel it shows. */
export const TabsTab = React.forwardRef<HTMLButtonElement, TabsTabProps>(function TabsTab(
  { className, ...props },
  ref,
) {
  return <BaseTabs.Tab ref={ref} className={cx(styles.tab, className)} {...props} />;
});

export type TabsPanelProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseTabs.Panel>
>;

/**
 * The content for one tab. Hidden panels are removed from the page unless
 * `keepMounted` is set, which preserves their state and scroll position.
 */
export const TabsPanel = React.forwardRef<HTMLDivElement, TabsPanelProps>(
  function TabsPanel({ className, ...props }, ref) {
    return (
      <BaseTabs.Panel ref={ref} className={cx(styles.panel, className)} {...props} />
    );
  },
);
