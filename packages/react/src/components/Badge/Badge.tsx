import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cx } from '../../utils/cx';
import { formatCount, formatExactCount } from '../../utils/formatCount';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './Badge.module.css';

const badgeVariants = cva(styles.root, {
  variants: {
    variant: {
      neutral: styles.neutral,
      accent: styles.accent,
      danger: styles.danger,
      success: styles.success,
      warning: styles.warning,
      outline: styles.outline,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
    },
    pill: {
      true: styles.pill,
    },
    count: {
      true: styles.count,
    },
  },
  defaultVariants: { variant: 'neutral', size: 'md' },
});

export interface BadgeProps
  extends
    React.ComponentPropsWithoutRef<'span'>,
    Omit<VariantProps<typeof badgeVariants>, 'count'> {
  /**
   * Shows a number in place of a text label. Large values are shortened to fit
   * (1.2K, 12K, 1.2M), and screen readers get the full number.
   *
   * With `count` set, `children` is not shown. It is read out after the number to
   * say what is being counted: `<Badge count={3}>items</Badge>` shows "3" and is
   * announced as "3 items".
   */
  count?: number;
  /** With `count`: caps the display, so values above it show as "99+". */
  max?: number;
  /** With `count`: locale for the number. Fixed to `en-US` by default so server and browser match. */
  locale?: string;
}

/**
 * A short, static label for status, category or metadata. It is not interactive:
 * for something clickable, use a Button or Link.
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, size, pill, count, max, locale, className, children, ...props },
  ref,
) {
  const isCount = count !== undefined;

  return (
    <span
      ref={ref}
      className={cx(badgeVariants({ variant, size, pill, count: isCount }), className)}
      {...props}
    >
      {isCount ? (
        <>
          <span aria-hidden="true">{formatCount(count, { max, locale })}</span>
          <VisuallyHidden>
            {formatExactCount(count, locale)}
            {children ? <> {children}</> : null}
          </VisuallyHidden>
        </>
      ) : (
        children
      )}
    </span>
  );
});
