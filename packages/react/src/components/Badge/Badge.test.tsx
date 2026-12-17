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

  it('shows a count as a bare number and reads out what it counts', () => {
    render(
      <Badge count={3} data-testid="badge">
        items
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('count');
    expect(badge.querySelector('[aria-hidden="true"]')).toHaveTextContent(/^3$/);
    // What assistive technology reads: the hidden text, without the aria-hidden copy.
    expect(screen.getByText('3 items')).toBeInTheDocument();
  });

  it('shortens a large count on screen and keeps the full number for screen readers', () => {
    render(
      <Badge count={12480} data-testid="badge">
        tokens
      </Badge>,
    );
    expect(
      screen.getByTestId('badge').querySelector('[aria-hidden="true"]'),
    ).toHaveTextContent(/^12K$/);
    expect(screen.getByText('12,480 tokens')).toBeInTheDocument();
  });

  it('caps a count at max', () => {
    render(<Badge count={250} max={99} data-testid="badge" />);
    expect(
      screen.getByTestId('badge').querySelector('[aria-hidden="true"]'),
    ).toHaveTextContent(/^99\+$/);
    expect(screen.getByText('250')).toBeInTheDocument();
  });

  it('shows zero when the count is zero', () => {
    render(<Badge count={0} data-testid="badge" />);
    expect(
      screen.getByTestId('badge').querySelector('[aria-hidden="true"]'),
    ).toHaveTextContent(/^0$/);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Badge variant="danger">Deprecated</Badge>);
    expect(await getA11yViolations(container)).toEqual([]);
  });

  it('applies the warning variant', () => {
    render(<Badge variant="warning">Slow</Badge>);
    expect(screen.getByText('Slow')).toHaveClass('warning');
  });
});
