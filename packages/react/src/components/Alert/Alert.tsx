import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Alert.module.css';

export type AlertVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

const circle = <circle cx="10" cy="10" r="7.5" />;

/** Warning uses a triangle, so it differs from danger by shape as well as color. */
const icon: Record<AlertVariant, React.ReactNode> = {
  neutral: (
    <>
      {circle}
      <path d="M10 9v5M10 6.5v.01" />
    </>
  ),
  info: (
    <>
      {circle}
      <path d="M10 9v5M10 6.5v.01" />
    </>
  ),
  success: (
    <>
      {circle}
      <path d="M6.5 10.5l2.5 2.5 4.5-5.5" />
    </>
  ),
  warning: <path d="M10 3l7.5 13.5h-15zM10 8.5v3.5M10 14.25v.01" />,
  danger: (
    <>
      {circle}
      <path d="M10 6v5M10 13.5v.01" />
    </>
  ),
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
        {icon[variant]}
      </svg>
      <div className={styles.content}>
        {title && <span className={styles.title}>{title}</span>}
        {children && <span>{children}</span>}
      </div>
    </div>
  );
});
