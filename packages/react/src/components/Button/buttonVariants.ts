import { cva, type VariantProps } from 'class-variance-authority';
import styles from './Button.module.css';

/**
 * Class names for the button look. Kept outside the client component so server
 * components and non-button elements (see ButtonLink) can share the same styles.
 */
export const buttonVariants = cva(styles.root, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      ghost: styles.ghost,
      danger: styles.danger,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    fullWidth: {
      true: styles.fullWidth,
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
