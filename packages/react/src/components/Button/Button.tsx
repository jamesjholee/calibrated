'use client';

import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { cx } from '../../utils/cx';
import { SpinnerRing } from '../Spinner/SpinnerRing';
import { buttonVariants, type ButtonVariantProps } from './buttonVariants';
import styles from './Button.module.css';

export interface ButtonProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof BaseButton>, 'className'>,
    ButtonVariantProps {
  className?: string;
  /**
   * Shows a spinner and blocks activation. The button stays focusable so keyboard
   * and screen reader users do not lose their place.
   */
  loading?: boolean;
  /** Decorative icon before the label. */
  startIcon?: React.ReactNode;
  /** Decorative icon after the label. */
  endIcon?: React.ReactNode;
}

/**
 * Triggers an action. For navigation, use `ButtonLink`.
 *
 * Unlike a native button, `type="submit"` must be set explicitly to submit a form.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    size,
    fullWidth,
    loading = false,
    disabled = false,
    focusableWhenDisabled,
    startIcon,
    endIcon,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || focusableWhenDisabled}
      aria-busy={loading || undefined}
      data-loading={loading ? '' : undefined}
      className={cx(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {loading ? (
        <SpinnerRing className={styles.spinner} />
      ) : (
        startIcon && (
          <span className={styles.icon} aria-hidden="true">
            {startIcon}
          </span>
        )
      )}
      {children}
      {endIcon && (
        <span className={styles.icon} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </BaseButton>
  );
});
