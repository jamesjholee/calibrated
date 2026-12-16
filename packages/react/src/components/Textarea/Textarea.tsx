'use client';

import * as React from 'react';
import { Field as BaseField } from '@base-ui/react/field';
import { cx } from '../../utils/cx';
import styles from './Textarea.module.css';

export interface TextareaProps extends Omit<
  React.ComponentPropsWithoutRef<'textarea'>,
  'className'
> {
  className?: string;
  /** Called with the new value on every change. */
  onValueChange?: (value: string) => void;
}

/**
 * A multi-line text input. Inside `Field.Root` it is labelled, described and
 * validated automatically. Used alone, give it an `aria-label`.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, rows = 4, onValueChange, onChange, ...props }, ref) {
    return (
      <BaseField.Control
        // Base UI's field control drives labelling and validation. Rendering it as a
        // textarea keeps that wiring identical to Input.
        render={
          <textarea
            ref={ref}
            rows={rows}
            onChange={(event) => {
              onChange?.(event);
              onValueChange?.(event.currentTarget.value);
            }}
            {...props}
          />
        }
        className={cx(styles.root, className)}
      />
    );
  },
);
