import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Dialog } from '.';

type ExampleProps = {
  root?: Partial<React.ComponentProps<typeof Dialog.Root>>;
  popup?: Partial<React.ComponentProps<typeof Dialog.Popup>>;
};

function Example({ root, popup }: ExampleProps) {
  return (
    <Dialog.Root {...root}>
      <Dialog.Trigger render={<Button variant="secondary" />}>Settings</Dialog.Trigger>
      <Dialog.Popup {...popup}>
        <Dialog.Header>
          <Dialog.Title>API key</Dialog.Title>
          <Dialog.Description>Stored in this browser only.</Dialog.Description>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body>
          <input aria-label="Key" />
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
          <Button>Save</Button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

const open = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Settings' }));
  return screen.findByRole('dialog');
};

describe('Dialog', () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  it('is closed until the trigger is activated', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: 'Settings' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await open(user);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('is named by its title and described by its description', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const dialog = await open(user);

    expect(dialog).toHaveAccessibleName('API key');
    expect(dialog).toHaveAccessibleDescription('Stored in this browser only.');
    expect(
      screen.getByRole('heading', { level: 2, name: 'API key' }),
    ).toBeInTheDocument();
  });

  it('moves focus inside when it opens', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const dialog = await open(user);
    await waitFor(() =>
      expect(dialog).toContainElement(document.activeElement as HTMLElement),
    );
  });

  // The Tab cycle itself depends on browser focus behavior that jsdom does not
  // reproduce, so it is verified in a real browser against the Storybook build.
  // This test covers the other half of modality: the page behind is hidden from
  // assistive technology while the dialog is open.
  it('hides the rest of the page from assistive technology while open', async () => {
    const user = userEvent.setup();
    render(
      <>
        <a href="#elsewhere">Elsewhere</a>
        <Example />
      </>,
    );
    expect(screen.getByRole('link', { name: 'Elsewhere' })).toBeInTheDocument();

    await open(user);
    expect(screen.queryByRole('link', { name: 'Elsewhere' })).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('link', { name: 'Elsewhere' })).toBeInTheDocument();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await open(user);

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Settings' })).toHaveFocus();
  });

  it('closes from the labelled icon button', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await open(user);

    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes from a Dialog.Close composed with a Button', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await open(user);

    const cancel = screen.getByRole('button', { name: 'Cancel' });
    expect(cancel).toHaveClass('ghost');
    await user.click(cancel);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('lets the close button label be translated', async () => {
    const user = userEvent.setup();
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Popup>
          <Dialog.Header>
            <Dialog.Title>Titel</Dialog.Title>
            <Dialog.CloseButton label="Schließen" />
          </Dialog.Header>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example root={{ open: true, onOpenChange }} />);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    // The parent did not update `open`, so the dialog stays.
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('applies placement, size and custom classes and forwards the ref', async () => {
    const user = userEvent.setup();
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Example popup={{ placement: 'right', size: 'lg', className: 'custom', ref }} />,
    );
    const dialog = await open(user);

    expect(dialog).toHaveClass('popup', 'right', 'lg', 'custom');
    expect(ref.current).toBe(dialog);
    expect(dialog.parentElement).toHaveAttribute('data-placement', 'right');
  });

  it('defaults to a centered, medium dialog', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(await open(user)).toHaveClass('center', 'md');
  });

  it('warns in development when the dialog has no accessible name', async () => {
    const user = userEvent.setup();
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Popup>
          <Dialog.Body>No title here.</Dialog.Body>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');

    await waitFor(() =>
      expect(consoleError).toHaveBeenCalledWith(
        expect.stringContaining('Dialog.Popup has no accessible name'),
      ),
    );
  });

  it('does not warn when a title or an aria-label names the dialog', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Example />);
    await open(user);
    await new Promise((resolve) => setTimeout(resolve, 20));
    unmount();

    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Popup aria-label="Step detail">
          <Dialog.Body>Named by aria-label.</Dialog.Body>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(
      await screen.findByRole('dialog', { name: 'Step detail' }),
    ).toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(consoleError).not.toHaveBeenCalledWith(
      expect.stringContaining('Dialog.Popup has no accessible name'),
    );
  });

  it('closes only the top dialog on Escape when dialogs are nested', async () => {
    const user = userEvent.setup();
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open outer</Dialog.Trigger>
        <Dialog.Popup>
          <Dialog.Title>Outer</Dialog.Title>
          <Dialog.Root>
            <Dialog.Trigger>Open inner</Dialog.Trigger>
            <Dialog.Popup>
              <Dialog.Title>Inner</Dialog.Title>
              <Dialog.Close>Done</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Root>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Open outer' }));
    const outer = await screen.findByRole('dialog', { name: 'Outer' });
    await user.click(screen.getByRole('button', { name: 'Open inner' }));
    await screen.findByRole('dialog', { name: 'Inner' });
    expect(outer).toHaveAttribute('data-nested-dialog-open');
    // Only the outermost dialog dims the page.
    expect(document.querySelectorAll('.backdrop')).toHaveLength(1);

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Inner' })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole('dialog', { name: 'Outer' })).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Open inner' })).toHaveFocus(),
    );
  });

  it('closes both dialogs when the nested one also closes its parent', async () => {
    const user = userEvent.setup();
    function Confirming() {
      const [isOpen, setIsOpen] = React.useState(false);
      return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
          <Dialog.Trigger>Edit</Dialog.Trigger>
          <Dialog.Popup>
            <Dialog.Title>Editor</Dialog.Title>
            <input aria-label="Note" />
            <Dialog.Root>
              <Dialog.Trigger>Cancel</Dialog.Trigger>
              <Dialog.Popup>
                <Dialog.Title>Discard?</Dialog.Title>
                <Dialog.Close>Keep editing</Dialog.Close>
                <Dialog.Close onClick={() => setIsOpen(false)}>
                  Throw it away
                </Dialog.Close>
              </Dialog.Popup>
            </Dialog.Root>
          </Dialog.Popup>
        </Dialog.Root>
      );
    }
    render(<Confirming />);
    await user.click(screen.getByRole('button', { name: 'Edit' }));
    await user.type(await screen.findByLabelText('Note'), 'draft');

    // Keeping the draft brings the editor back with its content.
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    await user.click(await screen.findByRole('button', { name: 'Keep editing' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Discard?' })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole('dialog', { name: 'Editor' })).not.toHaveAttribute(
      'data-nested-dialog-open',
    );
    expect(screen.getByLabelText('Note')).toHaveValue('draft');

    // Discarding closes both and returns focus to the first trigger.
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    await user.click(await screen.findByRole('button', { name: 'Throw it away' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Edit' })).toHaveFocus(),
    );
  });

  it('leaves the page reachable when it is not modal', async () => {
    const user = userEvent.setup();
    render(
      <>
        <a href="#elsewhere">Elsewhere</a>
        <Example root={{ modal: false }} popup={{ backdrop: false }} />
      </>,
    );
    await open(user);

    expect(screen.getByRole('link', { name: 'Elsewhere' })).toBeInTheDocument();
    expect(document.querySelector('.backdrop')).not.toBeInTheDocument();
  });

  it('stays open on an outside click with disablePointerDismissal, and still closes on Escape', async () => {
    const user = userEvent.setup();
    render(<Example root={{ disablePointerDismissal: true }} />);
    await open(user);

    await user.click(document.querySelector('.backdrop') as HTMLElement);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes on an outside click by default', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await open(user);

    await user.click(document.querySelector('.backdrop') as HTMLElement);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('keeps its content in the DOM while closed with keepMounted', async () => {
    const user = userEvent.setup();
    render(<Example popup={{ keepMounted: true }} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Key', { selector: 'input' })).not.toBeVisible();

    const dialog = await open(user);
    await user.type(screen.getByLabelText('Key', { selector: 'input' }), 'abc');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeVisible());
    expect(screen.getByLabelText('Key', { selector: 'input' })).toHaveValue('abc');
  });

  it('opens from a detached trigger through a handle, with its payload', async () => {
    const user = userEvent.setup();
    const handle = Dialog.createHandle<string>();
    render(
      <>
        <Dialog.Trigger handle={handle} payload="plan">
          Row one
        </Dialog.Trigger>
        <Dialog.Trigger handle={handle} payload="respond">
          Row two
        </Dialog.Trigger>
        <Dialog.Root handle={handle}>
          {({ payload }) => (
            <Dialog.Popup>
              <Dialog.Title>{payload}</Dialog.Title>
            </Dialog.Popup>
          )}
        </Dialog.Root>
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Row two' }));
    expect(await screen.findByRole('dialog', { name: 'respond' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Row two' })).toHaveFocus();
  });

  it('submits a form inside it on Enter', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Popup>
          <form onSubmit={onSubmit}>
            <Dialog.Title>Rename</Dialog.Title>
            <input aria-label="Name" />
            <button type="submit">Save</button>
          </form>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.type(await screen.findByLabelText('Name'), 'x{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await open(user);
    // The dialog renders in a portal, so the whole document is checked.
    expect(await getA11yViolations(document.body)).toEqual([]);
  });
});
