import { render, screen } from '@testing-library/react';
import { Heading } from '.';

describe('Heading', () => {
  it('renders the tag for its level with a matching default size', () => {
    render(<Heading level={2}>Catalog</Heading>);
    const heading = screen.getByRole('heading', { level: 2, name: 'Catalog' });
    expect(heading.tagName).toBe('H2');
    expect(heading).toHaveClass('root', 'xl');
  });

  it('lets the visual size differ from the semantic level', () => {
    render(
      <Heading level={3} size="2xl" className="custom">
        Big
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveClass('xxl', 'custom');
    expect(heading).not.toHaveClass('lg');
  });
});
