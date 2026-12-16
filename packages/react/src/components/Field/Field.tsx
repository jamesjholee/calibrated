'use client';

import * as React from 'react';
import { Field as BaseField } from '@base-ui/react/field';
import { cx } from '../../utils/cx';
import styles from './Field.module.css';

type WithStringClassName<T> = Omit<T, 'className'> & { className?: string };

export type FieldRootProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseField.Root>
>;

/**
 * Groups a control with its label, description and error message, and wires the
 * `id`, `aria-describedby` and `aria-invalid` relationships between them.
 */
export const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(
  function FieldRoot({ className, ...props }, ref) {
    return <BaseField.Root ref={ref} className={cx(styles.root, className)} {...props} />;
  },
);

export type FieldLabelProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseField.Label>
>;

/** The control's accessible name. Clicking it focuses the control. */
export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(
  function FieldLabel({ className, ...props }, ref) {
    return (
      <BaseField.Label ref={ref} className={cx(styles.label, className)} {...props} />
    );
  },
);

export type FieldDescriptionProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseField.Description>
>;

/** Help text, announced with the control through `aria-describedby`. */
export const FieldDescription = React.forwardRef<
  HTMLParagraphElement,
  FieldDescriptionProps
>(function FieldDescription({ className, ...props }, ref) {
  return (
    <BaseField.Description
      ref={ref}
      className={cx(styles.description, className)}
      {...props}
    />
  );
});

export type FieldErrorProps = WithStringClassName<
  React.ComponentPropsWithoutRef<typeof BaseField.Error>
>;

/**
 * Validation message. Renders only when the field is invalid.
 *
 * With no children it shows the browser's native message. Pass `match` to show a
 * message for one validity state (`match="valueMissing"`), or `match` alone to
 * always show it, for example for an error returned by the server.
 */
export const FieldError = React.forwardRef<HTMLDivElement, FieldErrorProps>(
  function FieldError({ className, ...props }, ref) {
    return (
      <BaseField.Error ref={ref} className={cx(styles.error, className)} {...props} />
    );
  },
);
