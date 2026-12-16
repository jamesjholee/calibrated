import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Container.module.css';

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  /** The element to render. Use `main`, `section` or `header` for landmarks. */
  as?: 'div' | 'main' | 'section' | 'article' | 'header' | 'footer' | 'nav';
  /** Maximum content width. */
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/** Centers content and caps its width, with responsive side padding. */
export const Container = React.forwardRef<HTMLElement, ContainerProps>(function Container(
  { as: Tag = 'div', size = 'lg', className, ...props },
  ref,
) {
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cx(styles.root, styles[size], className)}
      {...props}
    />
  );
});
