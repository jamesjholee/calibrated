import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Collapsible } from '.';

type ExampleProps = {
  root?: Partial<React.ComponentProps<typeof Collapsible.Root>>;
  panel?: Partial<React.ComponentProps<typeof Collapsible.Panel>>;
};

function Example({ root, panel }: ExampleProps) {
  return (
    <Collapsible.Root {...root}>
      <Collapsible.Trigger>Tool output</Collapsible.Trigger>
      <Collapsible.Panel {...panel}>{'{ "temp_c": 19 }'}</Collapsible.Panel>
    </Collapsible.Root>
  );
}

const trigger = () => screen.getByRole('button', { name: 'Tool output' });
const content = () => screen.queryByText('{ "temp_c": 19 }');

describe('Collapsible', () => {
  it('is collapsed by default and reports it on the trigger', () => {
    render(<Example />);
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(content()).not.toBeInTheDocument();
  });

  it('expands on click, reports it, and points the trigger at the panel', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('data-panel-open');
    expect(content()).toBeVisible();

    const panelId = trigger().getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId as string)).toContainElement(content());
  });

  it('collapses again and reports it', async () => {
    const user = userEvent.setup();
    render(<Example root={{ defaultOpen: true }} />);
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');

    await user.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(content()).not.toBeInTheDocument());
  });

  it('toggles with Enter and Space', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    expect(trigger()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard(' ');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example root={{ disabled: true, onOpenChange }} />);

    await user.click(trigger());
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example root={{ open: false, onOpenChange }} />);

    await user.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    // The parent did not update `open`, so it stays collapsed.
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps the panel in the DOM, hidden, with keepMounted', () => {
    render(<Example panel={{ keepMounted: true }} />);
    expect(content()).toBeInTheDocument();
    expect(content()).not.toBeVisible();
  });

  it('hides the chevron from assistive technology', () => {
    render(<Example />);
    expect(trigger().querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('merges custom classes and forwards refs', () => {
    const rootRef = React.createRef<HTMLDivElement>();
    const triggerRef = React.createRef<HTMLButtonElement>();
    const panelRef = React.createRef<HTMLDivElement>();
    render(
      <Collapsible.Root ref={rootRef} defaultOpen className="custom-root">
        <Collapsible.Trigger ref={triggerRef} className="custom-trigger">
          Raw
        </Collapsible.Trigger>
        <Collapsible.Panel ref={panelRef} className="custom-panel">
          Body
        </Collapsible.Panel>
      </Collapsible.Root>,
    );
    expect(rootRef.current).toHaveClass('root', 'custom-root');
    expect(triggerRef.current).toHaveClass('trigger', 'custom-trigger');
    expect(panelRef.current).toHaveClass('panel', 'custom-panel');
  });

  it('has no accessibility violations collapsed or expanded', async () => {
    const user = userEvent.setup();
    const { container } = render(<Example />);
    expect(await getA11yViolations(container)).toEqual([]);

    await user.click(trigger());
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
