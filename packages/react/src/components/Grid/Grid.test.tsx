import { render, screen } from '@testing-library/react';
import { Grid } from '.';

describe('Grid', () => {
  it('creates a fixed number of equal columns', () => {
    render(<Grid columns={3} gap={6} data-testid="grid" />);
    const style = screen.getByTestId('grid').style;
    expect(style.getPropertyValue('--_columns')).toBe('repeat(3, minmax(0, 1fr))');
    expect(style.getPropertyValue('--_gap')).toBe('var(--ds-space-6)');
  });

  it('fits as many columns as the container allows with minItemWidth', () => {
    render(<Grid minItemWidth="16rem" data-testid="grid" />);
    expect(screen.getByTestId('grid').style.getPropertyValue('--_columns')).toBe(
      'repeat(auto-fill, minmax(min(16rem, 100%), 1fr))',
    );
  });
});
