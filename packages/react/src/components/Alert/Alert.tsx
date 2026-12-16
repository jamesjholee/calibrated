import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Alert.module.css';

export type AlertVariant = 'neutral' | 'info' | 'success' | 'danger';

const iconPath: Record<AlertVariant, React.ReactNode> = {
  neutral: <path d="M10 9v5M10 6.5v.01" />,
  info: <path d="M10 9v5M10 6.5v.01" />,
  success: <path d="M6.5 10.5l2.5 2.5 4.5-5.5" />,
  danger: <path d="M10 6v5M10 13.5v.01" />,
};

export interface AlertProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'title'> {
  variant?: AlertVariant;
  /** A short summary shown in bold before the message. */
  title?: React.ReactNode;
}

/**
 * A message about the result of an action or the state of the page.
 *
 * It is a live region: `danger` uses `role="alert"`, which interrupts screen
 * readers, and the other variants use the polite `role="status"`. Render it when
 * the event happens, so the message is announced. Pass `role` to override.
 */
export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { variant = 'neutral', title, role, className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role={role ?? (variant === 'danger' ? 'alert' : 'status')}
      className={cx(styles.root, styles[variant], className)}
      {...props}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7.5" />
        {iconPath[variant]}
      </svg>
      <div className={styles.content}>
        {title && <span className={styles.title}>{title}</span>}
        {children && <span>{children}</span>}
      </div>
    </div>
  );
});
