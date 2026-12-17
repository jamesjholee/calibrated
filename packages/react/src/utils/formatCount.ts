export interface FormatCountOptions {
  /** Caps the display: values above it show as the cap followed by "+", such as "99+". */
  max?: number;
  /**
   * Locale for digits and unit letters. Fixed by default so the server and the
   * browser always render the same text; pass the user's locale to localize it.
   */
  locale?: string;
}

/** Non-finite and negative input counts as zero, and fractions are dropped. */
function normalize(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;
}

/**
 * Formats a count for a small space. Up to 999 it is shown in full. Above that it
 * is shortened to at most four characters: 1.2K, 12K, 123K, 1.2M.
 *
 * Shortened values round down, so "1.2K" always means at least 1,200.
 */
export function formatCount(value: number, options: FormatCountOptions = {}): string {
  const { max, locale = 'en-US' } = options;
  const count = normalize(value);

  if (max !== undefined && count > max) {
    return `${formatCount(max, { locale })}+`;
  }
  if (count < 1000) {
    return new Intl.NumberFormat(locale).format(count);
  }

  // One decimal only while the shortened number is a single digit (1.2K, not 12.4K).
  const leadingDigits = (Math.floor(Math.log10(count)) % 3) + 1;
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: leadingDigits === 1 ? 1 : 0,
    roundingMode: 'trunc',
  } as Intl.NumberFormatOptions).format(count);
}

/** The full number with grouping separators, such as "12,480". */
export function formatExactCount(value: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(normalize(value));
}
