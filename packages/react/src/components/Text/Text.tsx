import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cx } from '../../utils/cx';
import styles from './Text.module.css';

const textVariants = cva(styles.root, {
  variants: {
    size: { xs: styles.xs, sm: styles.sm, md: styles.md, lg: styles.lg },
    tone: { default: styles.default, muted: styles.muted, danger: styles.danger },
    weight: { regular: undefined, medium: styles.medium, semibold: styles.semibold },
    mono: { true: styles.mono },
    truncate: { true: styles.truncate },
  },
  defaultVariants: { size: 'md', tone: 'default', weight: 'regular' },
});

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  /** The element to render. Defaults to a paragraph. */
  as?: 'p' | 'span' | 'div' | 'li' | 'dt' | 'dd' | 'figcaption' | 'small' | 'time';
}

/** Body text with the system's sizes, tones and weights. */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'p', size, tone, weight, mono, truncate, className, ...props },
  ref,
) {
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cx(textVariants({ size, tone, weight, mono, truncate }), className)}
      {...props}
    />
  );
});
