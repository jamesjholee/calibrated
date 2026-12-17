import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Tooltip } from '.';

type ExampleProps = {
  root?: Partial<React.ComponentProps<typeof Tooltip.Root>>;
  popup?: Partial<React.ComponentProps<typeof Tooltip.Popup>>;
};

function Example({ root, popup }: ExampleProps) {
  return (
    <Tooltip.Root {...root}>
      <Tooltip.Trigger
        delay={0}
        aria-label="Copy run ID"
        render={<Button variant="ghost" />}
      >
        <svg aria-hidden="true" width="16" height="16" />
      </Tooltip.Trigger>
      <Tooltip.Popup {...popup}>Copy run ID</Tooltip.Popup>
    </Tooltip.Root>
  );
}

const tip = () => screen.queryByText('Copy run ID');

describe('Tooltip', () => {
  it('is closed until the trigger is hovered or focused', () => {
    render(<Example />);
    expect(tip()).not.toBeInTheDocument();
  });

  it('opens on keyboard focus and closes on blur', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    expect(screen.getByRole('button', { name: 'Copy run ID' })).toHaveFocus();
    await waitFor(() => expect(tip()).toBeInTheDocument());

    await user.tab();
    await waitFor(() => expect(tip()).not.toBeInTheDocument());
  });

  it('opens on hover and closes when the pointer leaves', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Copy run ID' });

    await user.hover(trigger);
    await waitFor(() => expect(tip()).toBeInTheDocument());

    await user.unhover(trigger);
    await waitFor(() => expect(tip()).not.toBeInTheDocument());
  });

  it('closes on Escape without moving focus', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    await waitFor(() => expect(tip()).toBeInTheDocument());
    await user.keyboard('{Escape}');
    await waitFor(() => expect(tip()).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Copy run ID' })).toHaveFocus();
  });

  it('closes when the trigger is clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Tooltip.Root>
        <Tooltip.Trigger delay={0} onClick={onClick}>
          Copy
        </Tooltip.Trigger>
        <Tooltip.Popup>Copy run ID</Tooltip.Popup>
      </Tooltip.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Copy' });
    await user.hover(trigger);
    await waitFor(() => expect(tip()).toBeInTheDocument());

    await user.click(trigger);
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(tip()).not.toBeInTheDocument());
  });

  // The tooltip is a visual hint. The trigger keeps its own name, so nothing is
  // lost when the tooltip never shows, as on a touch screen.
  it('leaves the accessible name to the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Copy run ID' });

    await user.tab();
    await waitFor(() => expect(tip()).toBeInTheDocument());
    expect(trigger).toHaveAccessibleName('Copy run ID');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(tip()).toHaveAttribute('aria-hidden', 'true');
  });

  it('composes the trigger with a Button', () => {
    render(<Example />);
    expect(screen.getByRole('button', { name: 'Copy run ID' })).toHaveClass('ghost');
  });

  it('does not open when disabled', async () => {
    const user = userEvent.setup();
    render(<Example root={{ disabled: true }} />);

    await user.tab();
    await user.hover(screen.getByRole('button', { name: 'Copy run ID' }));
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(tip()).not.toBeInTheDocument();
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example root={{ open: true, onOpenChange }} />);

    expect(await screen.findByText('Copy run ID')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('applies side, align, custom classes and forwards the ref', async () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Example
        root={{ defaultOpen: true }}
        popup={{ side: 'bottom', align: 'start', className: 'custom', ref }}
      />,
    );
    const popup = await screen.findByText('Copy run ID');

    expect(popup).toHaveClass('popup', 'custom');
    expect(ref.current).toBe(popup);
    await waitFor(() => expect(popup).toHaveAttribute('data-side', 'bottom'));
    expect(popup).toHaveAttribute('data-align', 'start');
  });

  it('renders an arrow only when asked', async () => {
    const { unmount } = render(<Example root={{ defaultOpen: true }} />);
    expect((await screen.findByText('Copy run ID')).querySelector('.arrow')).toBeNull();
    unmount();

    render(<Example root={{ defaultOpen: true }} popup={{ arrow: true }} />);
    const arrow = (await screen.findByText('Copy run ID')).querySelector('.arrow');
    expect(arrow).toBeInTheDocument();
    expect(arrow).toHaveAttribute('aria-hidden', 'true');
  });

  it('opens from a detached trigger through a handle, with its payload', async () => {
    const user = userEvent.setup();
    const handle = Tooltip.createHandle<string>();
    render(
      <>
        <Tooltip.Trigger handle={handle} payload="12:04:31.220" delay={0}>
          12:04
        </Tooltip.Trigger>
        <Tooltip.Root handle={handle}>
          {({ payload }) => <Tooltip.Popup>{payload}</Tooltip.Popup>}
        </Tooltip.Root>
      </>,
    );
    await user.tab();
    expect(await screen.findByText('12:04:31.220')).toBeInTheDocument();
  });

  it('opens on a disabled button that is kept focusable', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip.Root>
        <Tooltip.Trigger delay={0} render={<Button disabled focusableWhenDisabled />}>
          Replay
        </Tooltip.Trigger>
        <Tooltip.Popup>Add an API key first</Tooltip.Popup>
      </Tooltip.Root>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Replay' })).toHaveFocus();
    expect(await screen.findByText('Add an API key first')).toBeInTheDocument();
  });

  it('has no accessibility violations when open', async () => {
    render(
      <main>
        <Example root={{ defaultOpen: true }} />
      </main>,
    );
    await screen.findByText('Copy run ID');
    expect(await getA11yViolations(document.body)).toEqual([]);
  });
});
