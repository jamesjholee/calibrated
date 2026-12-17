'use client';

import * as React from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { cx } from '../../utils/cx';
import { warn } from '../../utils/warn';
import styles from './Dialog.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };

export type DialogRootProps = React.ComponentProps<typeof BaseDialog.Root>;

/**
 * Groups the parts of a dialog and holds its open state. Uncontrolled by default;
 * pass `open` and `onOpenChange` to control it.
 */
export const DialogRoot = BaseDialog.Root;

export type DialogTriggerProps = React.ComponentPropsWithoutRef<
  typeof BaseDialog.Trigger
>;

/**
 * Opens the dialog. It is unstyled: compose it with a Button through `render`,
 * `<Dialog.Trigger render={<Button variant="secondary" />}>Settings</Dialog.Trigger>`.
 * Focus returns here when the dialog closes.
 */
export const DialogTrigger = BaseDialog.Trigger;

export type DialogCloseProps = React.ComponentPropsWithoutRef<typeof BaseDialog.Close>;

/** Closes the dialog. Unstyled, like the trigger: compose it with a Button through `render`. */
export const DialogClose = BaseDialog.Close;

export type DialogPlacement = 'center' | 'right' | 'left' | 'bottom';
export type DialogSize = 'sm' | 'md' | 'lg' | 'full';

export interface DialogPopupProps extends WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseDialog.Popup>
> {
  /**
   * Where the popup sits. `center` is a classic dialog. `right` and `left` are
   * drawers that slide in from the side, and `bottom` is a sheet that slides up.
   */
  placement?: DialogPlacement;
  /**
   * Width for `center`, `right` and `left`; maximum height for `bottom`.
   * `full` fills the screen, which suits a detail view on a phone.
   */
  size?: DialogSize;
}

/**
 * The dialog surface. It renders its own portal, backdrop and positioning layer,
 * traps focus while open, closes on Escape or a click outside, and returns focus
 * to the trigger.
 *
 * Every dialog needs an accessible name: include a `Dialog.Title`, or pass
 * `aria-label` when there is no visible title.
 */
export const DialogPopup = React.forwardRef<HTMLDivElement, DialogPopupProps>(
  function DialogPopup(
    { placement = 'center', size = 'md', className, children, ...props },
    forwardedRef,
  ) {
    // The popup element only exists while the dialog is open, so the name check
    // runs from the ref when it appears. It waits a tick because the title
    // registers its id with the popup after the first render.
    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        if (typeof forwardedRef === 'function') forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;

        if (!node) return;
        setTimeout(() => {
          if (!node.isConnected) return;
          const labelledBy = node.getAttribute('aria-labelledby');
          const hasTitle = labelledBy
            ? labelledBy.split(/\s+/).some((id) => node.ownerDocument.getElementById(id))
            : false;
          if (!hasTitle && !node.getAttribute('aria-label')) {
            warn(
              'Dialog.Popup has no accessible name. Add a <Dialog.Title>, or pass aria-label ' +
                'when the dialog has no visible title.',
            );
          }
        }, 0);
      },
      [forwardedRef],
    );

    return (
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.backdrop} />
        <BaseDialog.Viewport
          className={styles.viewport}
          data-placement={placement}
          data-size={size}
        >
          <BaseDialog.Popup
            ref={setRefs}
            className={cx(styles.popup, styles[placement], styles[size], className)}
            {...props}
          >
            {children}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    );
  },
);

export type DialogSectionProps = React.ComponentPropsWithoutRef<'div'>;

/**
 * The top row. Put `Dialog.Title` and `Dialog.Description` inside it, followed by
 * `Dialog.CloseButton` to place the close button in the corner.
 */
export const DialogHeader = React.forwardRef<HTMLDivElement, DialogSectionProps>(
  function DialogHeader({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.header, className)} {...props} />;
  },
);

export type DialogTitleProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseDialog.Title>
>;

/** The dialog's name, announced when it opens. Renders an `h2`. */
export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  function DialogTitle({ className, ...props }, ref) {
    return (
      <BaseDialog.Title ref={ref} className={cx(styles.title, className)} {...props} />
    );
  },
);

export type DialogDescriptionProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseDialog.Description>
>;

/** Supporting text, announced after the title when the dialog opens. */
export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
      ref={ref}
      className={cx(styles.description, className)}
      {...props}
    />
  );
});

/** The main content. It scrolls when it is taller than the space available. */
export const DialogBody = React.forwardRef<HTMLDivElement, DialogSectionProps>(
  function DialogBody({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.body, className)} {...props} />;
  },
);

/** Holds the actions, aligned to the end. Stays in view while the body scrolls. */
export const DialogFooter = React.forwardRef<HTMLDivElement, DialogSectionProps>(
  function DialogFooter({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.footer, className)} {...props} />;
  },
);

export interface DialogCloseButtonProps extends WithStringClassName<
  Omit<React.ComponentPropsWithoutRef<typeof BaseDialog.Close>, 'children'>
> {
  /** The accessible name of the button. Translate it with the rest of your interface. */
  label?: string;
}

/** An icon-only close button for the corner of the header. */
export const DialogCloseButton = React.forwardRef<
  HTMLButtonElement,
  DialogCloseButtonProps
>(function DialogCloseButton({ label = 'Close', className, ...props }, ref) {
  return (
    <BaseDialog.Close
      ref={ref}
      aria-label={label}
      className={cx(styles.closeButton, className)}
      {...props}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </BaseDialog.Close>
  );
});
