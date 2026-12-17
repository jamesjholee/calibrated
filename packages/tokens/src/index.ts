/**
 * Typed references to the Calibrated CSS variables, for use in JS (inline styles,
 * charts, canvas). Values are `var(--ds-*)` strings, so they follow the active theme.
 *
 * tokens.css is the source of truth. `pnpm build` fails if a name here is missing there.
 */
const v = <T extends string>(name: T) => `var(--ds-${name})` as const;

export const color = {
  bg: {
    canvas: v('color-bg-canvas'),
    surface: v('color-bg-surface'),
    subtle: v('color-bg-subtle'),
    subtleHover: v('color-bg-subtle-hover'),
    subtleActive: v('color-bg-subtle-active'),
    disabled: v('color-bg-disabled'),
  },
  fg: {
    default: v('color-fg-default'),
    muted: v('color-fg-muted'),
    placeholder: v('color-fg-placeholder'),
    disabled: v('color-fg-disabled'),
  },
  border: {
    default: v('color-border-default'),
    strong: v('color-border-strong'),
  },
  accent: {
    bg: v('color-accent-bg'),
    bgHover: v('color-accent-bg-hover'),
    bgActive: v('color-accent-bg-active'),
    bgSubtle: v('color-accent-bg-subtle'),
    fg: v('color-accent-fg'),
    on: v('color-on-accent'),
  },
  danger: {
    bg: v('color-danger-bg'),
    bgHover: v('color-danger-bg-hover'),
    bgActive: v('color-danger-bg-active'),
    bgSubtle: v('color-danger-bg-subtle'),
    fg: v('color-danger-fg'),
    on: v('color-on-danger'),
  },
  success: {
    bg: v('color-success-bg'),
    bgHover: v('color-success-bg-hover'),
    bgActive: v('color-success-bg-active'),
    bgSubtle: v('color-success-bg-subtle'),
    fg: v('color-success-fg'),
    on: v('color-on-success'),
  },
  warning: {
    bg: v('color-warning-bg'),
    bgHover: v('color-warning-bg-hover'),
    bgActive: v('color-warning-bg-active'),
    bgSubtle: v('color-warning-bg-subtle'),
    fg: v('color-warning-fg'),
    on: v('color-on-warning'),
  },
  focusRing: v('color-focus-ring'),
  backdrop: v('color-backdrop'),
} as const;

export const space = {
  0: v('space-0'),
  1: v('space-1'),
  2: v('space-2'),
  3: v('space-3'),
  4: v('space-4'),
  5: v('space-5'),
  6: v('space-6'),
  8: v('space-8'),
  10: v('space-10'),
  12: v('space-12'),
  16: v('space-16'),
} as const;

export const fontSize = {
  xs: v('font-size-xs'),
  sm: v('font-size-sm'),
  md: v('font-size-md'),
  lg: v('font-size-lg'),
  xl: v('font-size-xl'),
  '2xl': v('font-size-2xl'),
  '3xl': v('font-size-3xl'),
} as const;

export const fontWeight = {
  regular: v('font-weight-regular'),
  medium: v('font-weight-medium'),
  semibold: v('font-weight-semibold'),
} as const;

export const font = {
  sans: v('font-sans'),
  mono: v('font-mono'),
} as const;

export const radius = {
  sm: v('radius-sm'),
  md: v('radius-md'),
  lg: v('radius-lg'),
  full: v('radius-full'),
} as const;

export const shadow = {
  xs: v('shadow-xs'),
  sm: v('shadow-sm'),
  md: v('shadow-md'),
  lg: v('shadow-lg'),
} as const;

export const duration = {
  fast: v('duration-fast'),
  base: v('duration-base'),
  slow: v('duration-slow'),
} as const;

export const easing = {
  standard: v('easing-standard'),
} as const;

export const zIndex = {
  base: v('z-base'),
  dropdown: v('z-dropdown'),
  overlay: v('z-overlay'),
  modal: v('z-modal'),
  popover: v('z-popover'),
  toast: v('z-toast'),
  tooltip: v('z-tooltip'),
} as const;

export const controlSize = {
  sm: v('size-control-sm'),
  md: v('size-control-md'),
  lg: v('size-control-lg'),
} as const;

export const tokens = {
  color,
  space,
  font,
  fontSize,
  fontWeight,
  radius,
  shadow,
  duration,
  easing,
  zIndex,
  controlSize,
} as const;

export type Tokens = typeof tokens;
