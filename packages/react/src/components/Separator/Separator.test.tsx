import { render, screen } from '@testing-library/react';
import { Separator } from '.';

describe('Separator', () => {
  it('is exposed as a horizontal separator by default', () => {
    render(<Separator />);
    expect(screen.getByRole('separator')).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );
  });

  it('supports vertical orientation', () => {
    render(<Separator orientation="vertical" className="custom" />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveClass('root', 'custom');
  });
});
