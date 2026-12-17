import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { Alert } from '.';

describe('Alert', () => {
  it('is a polite status region by default', () => {
    render(<Alert title="Saved.">Your changes are live.</Alert>);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Saved.Your changes are live.');
    expect(status).toHaveClass('root', 'neutral');
  });

  it('is an assertive alert for the danger variant', () => {
    render(<Alert variant="danger" title="The message did not send." />);
    expect(screen.getByRole('alert')).toHaveClass('danger');
  });

  it('lets the role be overridden', () => {
    render(
      <Alert variant="danger" role="status">
        Still retrying.
      </Alert>,
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('hides its icon from assistive technology', () => {
    render(<Alert variant="success">Done.</Alert>);
    expect(screen.getByRole('status').querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Alert variant="success" title="Message sent.">
        Thanks for writing.
      </Alert>,
    );
    expect(await getA11yViolations(container)).toEqual([]);
  });

  it('is a polite status for the warning variant, with its own icon shape', () => {
    render(<Alert variant="warning" title="Slow run." />);
    const alert = screen.getByRole('status');

    expect(alert).toHaveClass('warning');
    expect(alert.querySelector('svg circle')).toBeNull();
    expect(alert.querySelector('svg path')).toBeInTheDocument();
  });
});
