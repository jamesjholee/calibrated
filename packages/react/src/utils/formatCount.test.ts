import { formatCount, formatExactCount } from './formatCount';

describe('formatCount', () => {
  it.each([
    [0, '0'],
    [7, '7'],
    [999, '999'],
    [1000, '1K'],
    [1280, '1.2K'],
    [9999, '9.9K'],
    [12480, '12K'],
    [99950, '99K'],
    [999999, '999K'],
    [1000000, '1M'],
    [2345678, '2.3M'],
    [1500000000, '1.5B'],
  ])('formats %d as %s', (value, expected) => {
    expect(formatCount(value)).toBe(expected);
  });

  it('never needs more than four characters below a trillion', () => {
    for (const value of [
      1, 42, 999, 1001, 55555, 123456, 9876543, 987654321, 999999999999,
    ]) {
      expect(formatCount(value).length).toBeLessThanOrEqual(4);
    }
  });

  it('rounds down, so the short form never overstates the count', () => {
    expect(formatCount(1999)).toBe('1.9K');
    expect(formatCount(19999)).toBe('19K');
  });

  it('caps at max with a plus sign', () => {
    expect(formatCount(99, { max: 99 })).toBe('99');
    expect(formatCount(100, { max: 99 })).toBe('99+');
    expect(formatCount(5000, { max: 999 })).toBe('999+');
  });

  it('treats negative, fractional and non-finite input safely', () => {
    expect(formatCount(-5)).toBe('0');
    expect(formatCount(3.9)).toBe('3');
    expect(formatCount(Number.NaN)).toBe('0');
    expect(formatCount(Number.POSITIVE_INFINITY)).toBe('0');
  });

  it('localizes when a locale is passed', () => {
    expect(formatCount(1280, { locale: 'de-DE' })).not.toBe('1.2K');
  });
});

describe('formatExactCount', () => {
  it('adds grouping separators', () => {
    expect(formatExactCount(12480)).toBe('12,480');
    expect(formatExactCount(7)).toBe('7');
  });
});
