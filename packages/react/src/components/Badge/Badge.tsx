import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

const badgeVariants = cva(styles.root, {
  variants: {
    variant: {
      neutral: styles.neutral,
      accent: styles.accent,
      danger: styles.danger,
      success: styles.success,
      outline: styles.outline,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
    },
    pill: {
      true: styles.pill,
    },
  },
  defaultVariants: { variant: 'neutral', size: 'md' },
});

export interface BadgeProps
  extends React.ComponentPropsWithoutRef<'span'>, VariantProps<typeof badgeVariants> {}

/**
 * A short, static label for status, category or metadata. It is not interactive:
 * for something clickable, use a Button or Link.
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, size, pill, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(badgeVariants({ variant, size, pill }), className)}
      {...props}
    />
  );
});
