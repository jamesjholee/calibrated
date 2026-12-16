import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './SkipLink.module.css';

export type SkipLinkProps = React.ComponentPropsWithoutRef<'a'>;

/**
 * Lets keyboard users jump past navigation to the main content. Render it first
 * in the page and point `href` at the id of the main landmark.
 */
export const SkipLink = React.forwardRef<HTMLAnchorElement, SkipLinkProps>(
  function SkipLink(
    { href = '#main', className, children = 'Skip to content', ...props },
    ref,
  ) {
    return (
      <a ref={ref} href={href} className={cx(styles.root, className)} {...props}>
        {children}
      </a>
    );
  },
);
