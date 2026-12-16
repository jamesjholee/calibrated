import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { Badge } from '.';

describe('Badge', () => {
  it('renders its label with default variant and size', () => {
    render(<Badge>Frontend</Badge>);
    expect(screen.getByText('Frontend')).toHaveClass('root', 'neutral', 'md');
  });

  it('applies variant, size, pill and custom classes', () => {
    render(
      <Badge variant="accent" size="sm" pill className="custom">
        New
      </Badge>,
    );
    expect(screen.getByText('New')).toHaveClass('accent', 'sm', 'pill', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Badge variant="danger">Deprecated</Badge>);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
