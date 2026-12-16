import { render, screen } from '@testing-library/react';
import { VisuallyHidden } from '.';

describe('VisuallyHidden', () => {
  it('keeps its content in the accessibility tree', () => {
    render(
      <button>
        <svg aria-hidden="true" />
        <VisuallyHidden>Close</VisuallyHidden>
      </button>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });
});
