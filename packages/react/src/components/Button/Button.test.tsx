import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Button, ButtonLink } from '.';

describe('Button', () => {
  it('renders a button with its label as the accessible name', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('forwards its ref and native props to the button element', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} data-testid="save" name="intent" value="save">
        Save
      </Button>,
    );
    expect(ref.current).toBe(screen.getByTestId('save'));
    expect(ref.current).toHaveAttribute('name', 'intent');
  });

  it('applies variant and size classes and keeps a custom className', () => {
    render(
      <Button variant="danger" size="lg" className="custom">
        Delete
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveClass('root', 'danger', 'lg', 'custom');
  });

  it('defaults to the primary variant at medium size', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('primary', 'md');
  });

  it('activates with click, Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('does not activate when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );

    await user.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('stays focusable but blocks activation while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });

    await user.tab();
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');

    await user.keyboard('{Enter}');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('hides decorative icons from assistive technology', () => {
    render(<Button startIcon={<svg data-testid="icon" />}>Add item</Button>);
    expect(screen.getByRole('button', { name: 'Add item' })).toBeInTheDocument();
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('submits a form only when type="submit" is set', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button>Plain</Button>
        <Button type="submit">Send</Button>
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Plain' }));
    expect(onSubmit).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations in any state', async () => {
    const { container } = render(
      <>
        <Button>Default</Button>
        <Button variant="secondary" disabled>
          Disabled
        </Button>
        <Button loading>Loading</Button>
      </>,
    );
    expect(await getA11yViolations(container)).toEqual([]);
  });
});

describe('ButtonLink', () => {
  it('renders a real link with button styling', () => {
    render(
      <ButtonLink href="/docs" variant="secondary">
        Read the docs
      </ButtonLink>,
    );
    const link = screen.getByRole('link', { name: 'Read the docs' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('root', 'secondary', 'md');
  });
});
