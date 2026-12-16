import { render, screen } from '@testing-library/react';
import { Container } from '.';

describe('Container', () => {
  it('renders a landmark element at the chosen size', () => {
    render(
      <Container as="main" size="md" id="main">
        Content
      </Container>,
    );
    const main = screen.getByRole('main');
    expect(main).toHaveClass('root', 'md');
    expect(main).toHaveAttribute('id', 'main');
  });
});
