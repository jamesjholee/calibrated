import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SkipLink } from '.';

describe('SkipLink', () => {
  it('points to the main landmark with a default label', () => {
    render(<SkipLink />);
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main',
    );
  });

  it('is the first stop for keyboard users', async () => {
    const user = userEvent.setup();
    render(
      <>
        <SkipLink href="#content">Skip navigation</SkipLink>
        <a href="/">Home</a>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip navigation' })).toHaveFocus();
  });
});
