import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { VisuallyHidden } from '../VisuallyHidden';
import { Skeleton } from '.';

describe('Skeleton', () => {
  it('is hidden from assistive technology', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-hidden', 'true');
  });

  it('defaults to one line of text', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('root', 'text');
  });

  it('applies the shape', () => {
    render(
      <>
        <Skeleton shape="rect" data-testid="rect" />
        <Skeleton shape="circle" data-testid="circle" />
      </>,
    );
    expect(screen.getByTestId('rect')).toHaveClass('rect');
    expect(screen.getByTestId('circle')).toHaveClass('circle');
  });

  it('takes width and height as pixels or CSS lengths', () => {
    render(
      <>
        <Skeleton shape="rect" width={120} height={48} data-testid="pixels" />
        <Skeleton width="60%" data-testid="percent" />
      </>,
    );
    expect(screen.getByTestId('pixels')).toHaveStyle({ width: '120px', height: '48px' });
    expect(screen.getByTestId('percent')).toHaveStyle({ width: '60%' });
  });

  it('draws several lines of text', () => {
    render(<Skeleton lines={3} data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');

    expect(skeleton).toHaveClass('lines');
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton.querySelectorAll('.text')).toHaveLength(3);
  });

  it('merges custom classes and styles and forwards the ref', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Skeleton ref={ref} className="custom" style={{ marginTop: 4 }} data-testid="s" />,
    );
    const skeleton = screen.getByTestId('s');

    expect(skeleton).toHaveClass('root', 'custom');
    expect(skeleton).toHaveStyle({ marginTop: '4px' });
    expect(ref.current).toBe(skeleton);
  });

  it('has no accessibility violations inside a busy region', async () => {
    const { container } = render(
      <section aria-label="Steps" aria-busy="true">
        <VisuallyHidden>Loading steps</VisuallyHidden>
        <Skeleton lines={3} />
        <Skeleton shape="circle" />
      </section>,
    );
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
