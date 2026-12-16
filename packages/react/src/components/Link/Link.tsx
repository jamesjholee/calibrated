import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cx } from '../../utils/cx';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './Link.module.css';

const linkVariants = cva(styles.root, {
  variants: {
    variant: {
      accent: styles.accent,
      inherit: styles.inherit,
      plain: styles.plain,
    },
    stretched: {
      true: styles.stretched,
    },
  },
  defaultVariants: { variant: 'accent' },
});

export interface LinkProps
  extends React.ComponentPropsWithoutRef<'a'>, VariantProps<typeof linkVariants> {
  /**
   * Opens in a new tab, adds an icon, and tells screen reader users that a new tab
   * will open. Sets `target` and a safe `rel` for you.
   */
  external?: boolean;
}

/** An inline text link. For a link that looks like a button, use `ButtonLink`. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant, stretched, external = false, className, children, ...props },
  ref,
) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : null;

  return (
    <a
      ref={ref}
      className={cx(linkVariants({ variant, stretched }), className)}
      data-stretched={stretched ? '' : undefined}
      {...externalProps}
      {...props}
    >
      {children}
      {external && (
        <>
          <svg
            className={styles.externalIcon}
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.5 2.5h5v5M9.5 2.5l-7 7" />
          </svg>
          <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </>
      )}
    </a>
  );
});
