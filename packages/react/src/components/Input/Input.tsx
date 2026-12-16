'use client';

import * as React from 'react';
import { Input as BaseInput } from '@base-ui/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import { cx } from '../../utils/cx';
import styles from './Input.module.css';

const inputVariants = cva(styles.root, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
  },
  defaultVariants: { size: 'md' },
});

export interface InputProps
  // The native `size` attribute (width in characters) is replaced by the size variant.
  extends
    Omit<React.ComponentPropsWithoutRef<typeof BaseInput>, 'className' | 'size'>,
    VariantProps<typeof inputVariants> {
  className?: string;
}

/**
 * A single-line text input. Inside `Field.Root` it is labelled, described and
 * validated automatically. Used alone, give it an `aria-label`.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { size, className, ...props },
  ref,
) {
  return (
    <BaseInput ref={ref} className={cx(inputVariants({ size }), className)} {...props} />
  );
});
