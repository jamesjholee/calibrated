import * as React from 'react';
import { cx } from '../../utils/cx';
import { buttonVariants, type ButtonVariantProps } from './buttonVariants';
import styles from './Button.module.css';

export interface ButtonLinkProps
  extends React.ComponentPropsWithoutRef<'a'>, ButtonVariantProps {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

/**
 * A link that looks like a button. It renders a real `<a>`, so it keeps link
 * semantics: screen readers announce "link", and Cmd/Ctrl-click opens a new tab.
 *
 * Base UI's Button enforces `role="button"`, which is wrong for navigation, so
 * links share the styles instead of the component.
 */
export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    { variant, size, fullWidth, startIcon, endIcon, className, children, ...props },
    ref,
  ) {
    return (
      <a
        ref={ref}
        className={cx(buttonVariants({ variant, size, fullWidth }), className)}
        {...props}
      >
        {startIcon && (
          <span className={styles.icon} aria-hidden="true">
            {startIcon}
          </span>
        )}
        {children}
        {endIcon && (
          <span className={styles.icon} aria-hidden="true">
            {endIcon}
          </span>
        )}
      </a>
    );
  },
);
