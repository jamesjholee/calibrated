import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Spinner } from '.';

describe('Spinner', () => {
  it('is a status region with a default label', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading');
  });

  it('takes a specific label', () => {
    render(<Spinner label="Loading steps" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading steps');
  });

  it('hides the ring itself from assistive technology', () => {
    render(<Spinner />);
    expect(screen.getByRole('status').querySelector('.ring')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('applies size, custom classes and rest props, and forwards the ref', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} size="lg" className="custom" data-testid="spinner" />);
    const spinner = screen.getByTestId('spinner');

    expect(spinner).toHaveClass('root', 'lg', 'custom');
    expect(ref.current).toBe(spinner);
  });

  it('defaults to the medium size', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toHaveClass('md');
  });

  it("draws the same ring as Button's loading state", () => {
    render(
      <>
        <Spinner />
        <Button loading>Save</Button>
      </>,
    );
    const spinnerRing = screen.getByRole('status').querySelector('.ring');
    const buttonRing = screen
      .getByRole('button', { name: 'Save' })
      .querySelector('.ring');

    expect(spinnerRing).toBeInTheDocument();
    expect(buttonRing).toBeInTheDocument();
    expect(buttonRing?.tagName).toBe(spinnerRing?.tagName);
    // Inside a button the ring is decoration: the button reports busy itself,
    // and there is no second status region.
    expect(buttonRing).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
    expect(screen.getAllByRole('status')).toHaveLength(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Spinner label="Loading steps" />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
