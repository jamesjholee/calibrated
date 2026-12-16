import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { Link } from '.';

describe('Link', () => {
  it('renders an anchor and forwards its ref', () => {
    const ref = React.createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="/about">
        About
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveClass('root', 'accent');
    expect(ref.current).toBe(link);
  });

  it('does not open a new tab by default', () => {
    render(<Link href="/about">About</Link>);
    expect(screen.getByRole('link')).not.toHaveAttribute('target');
  });

  it('opens external links safely and announces the new tab', () => {
    render(
      <Link href="https://github.com" external>
        GitHub
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'GitHub (opens in a new tab)' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <p>
        Read the <Link href="/docs">documentation</Link> or the{' '}
        <Link href="https://github.com" external>
          source
        </Link>
        .
      </p>,
    );
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
