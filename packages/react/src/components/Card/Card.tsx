import * as React from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.css';

export interface CardRootProps extends React.HTMLAttributes<HTMLElement> {
  /** The element to render. Use `article` for self-contained items such as projects or posts. */
  as?: 'div' | 'article' | 'section' | 'li';
  variant?: 'outline' | 'elevated';
}

/**
 * A surface that groups related content. To make the whole card clickable, put a
 * `Link` with `stretched` inside `Card.Title`: the card gets one link with a clear
 * name, which is better for screen readers than wrapping everything in an anchor.
 */
export const CardRoot = React.forwardRef<HTMLElement, CardRootProps>(function CardRoot(
  { as: Tag = 'div', variant = 'outline', className, ...props },
  ref,
) {
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cx(styles.root, styles[variant], className)}
      {...props}
    />
  );
});

export interface CardMediaProps extends React.ComponentPropsWithoutRef<'div'> {
  /** Aspect ratio of the media area, as a CSS ratio such as `16 / 9` or `1`. */
  ratio?: string;
}

/** A fixed-ratio area for an image or video, which is cropped to fill it. */
export const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  function CardMedia({ ratio, className, style, ...props }, ref) {
    const vars = (ratio ? { '--_ratio': ratio } : {}) as React.CSSProperties;
    return (
      <div
        ref={ref}
        className={cx(styles.media, className)}
        style={{ ...vars, ...style }}
        {...props}
      />
    );
  },
);

export type CardSectionProps = React.ComponentPropsWithoutRef<'div'>;

/** Holds the title and description. */
export const CardHeader = React.forwardRef<HTMLDivElement, CardSectionProps>(
  function CardHeader({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.header, className)} {...props} />;
  },
);

/** The main content area. Grows to fill the card, which pins the footer to the bottom. */
export const CardBody = React.forwardRef<HTMLDivElement, CardSectionProps>(
  function CardBody({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.body, className)} {...props} />;
  },
);

/** Actions or metadata at the bottom of the card. */
export const CardFooter = React.forwardRef<HTMLDivElement, CardSectionProps>(
  function CardFooter({ className, ...props }, ref) {
    return <div ref={ref} className={cx(styles.footer, className)} {...props} />;
  },
);

export interface CardTitleProps extends React.ComponentPropsWithoutRef<'h3'> {
  /** Heading level. Pick the level that fits the page outline. */
  level?: 2 | 3 | 4 | 5 | 6;
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle({ level = 3, className, ...props }, ref) {
    const Tag = `h${level}` as const;
    return <Tag ref={ref} className={cx(styles.title, className)} {...props} />;
  },
);

export type CardDescriptionProps = React.ComponentPropsWithoutRef<'p'>;

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(function CardDescription({ className, ...props }, ref) {
  return <p ref={ref} className={cx(styles.description, className)} {...props} />;
});
