'use client';

import * as React from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { cx } from '../../utils/cx';
import styles from './Tooltip.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };
type PositionerProps = React.ComponentPropsWithoutRef<typeof BaseTooltip.Positioner>;

export type TooltipProviderProps = React.ComponentProps<typeof BaseTooltip.Provider>;

/**
 * Optional. Wrap a toolbar or the whole app to share one `delay`, and to let the
 * next tooltip open at once when the pointer moves between neighbouring triggers.
 */
export const TooltipProvider = BaseTooltip.Provider;

export type TooltipRootProps = React.ComponentProps<typeof BaseTooltip.Root>;

/** Groups a trigger with its tooltip and holds the open state. */
export const TooltipRoot = BaseTooltip.Root;

export type TooltipTriggerProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Trigger
>;

/**
 * The element the tooltip describes. It opens the tooltip on hover and on keyboard
 * focus, so it must be focusable: it renders a `button` by default. Compose it
 * with another component through `render`. Set the hover delay with `delay`.
 *
 * The tooltip does not name the trigger for assistive technology. An icon-only
 * button still needs its own `aria-label`.
 */
export const TooltipTrigger = BaseTooltip.Trigger;

/** Creates a handle that links one tooltip to triggers rendered elsewhere. */
export const createTooltipHandle = BaseTooltip.createHandle;

export interface TooltipPopupProps extends WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseTooltip.Popup>
> {
  /** Which side of the trigger to show on. Flips when there is no room. */
  side?: PositionerProps['side'];
  /** How to align along that side. */
  align?: PositionerProps['align'];
  /** Gap between the trigger and the tooltip, in pixels. */
  sideOffset?: PositionerProps['sideOffset'];
  /** Shows a small arrow pointing at the trigger. */
  arrow?: boolean;
}

/**
 * The tooltip bubble. It renders its own portal and positioning layer. Keep the
 * content short and plain: text, not controls.
 *
 * Tooltips do not open on touch screens and are hidden from screen readers, so
 * never put anything here that the user cannot get another way.
 */
export const TooltipPopup = React.forwardRef<HTMLDivElement, TooltipPopupProps>(
  function TooltipPopup(
    {
      side = 'top',
      align = 'center',
      sideOffset = 6,
      arrow = false,
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          className={styles.positioner}
          side={side}
          align={align}
          sideOffset={arrow ? Number(sideOffset) + 2 : sideOffset}
        >
          {/*
            The popup is a visual hint that nothing points to, so it is hidden from
            assistive technology. Left exposed it would be stray text at the end of
            the page, outside every landmark. The trigger carries the name.
          */}
          <BaseTooltip.Popup
            ref={ref}
            aria-hidden="true"
            className={cx(styles.popup, className)}
            {...props}
          >
            {arrow ? <BaseTooltip.Arrow className={styles.arrow} /> : null}
            {children}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    );
  },
);
