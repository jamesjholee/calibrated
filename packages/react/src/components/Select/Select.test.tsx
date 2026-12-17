import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Field } from '../Field';
import { Select } from '.';

const speeds = [
  { value: '0.5', label: '0.5×' },
  { value: '1', label: '1×' },
  { value: '2', label: '2×' },
];

type ExampleProps = {
  root?: Partial<React.ComponentProps<typeof Select.Root<string>>>;
  trigger?: Partial<React.ComponentProps<typeof Select.Trigger>>;
  popup?: Partial<React.ComponentProps<typeof Select.Popup>>;
};

function Example({ root, trigger, popup }: ExampleProps) {
  return (
    <Select.Root items={speeds} defaultValue="1" {...root}>
      <Select.Trigger aria-label="Playback speed" {...trigger} />
      <Select.Popup {...popup}>
        {speeds.map((speed) => (
          <Select.Item
            key={speed.value}
            value={speed.value}
            disabled={speed.value === '0.5'}
          >
            {speed.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
}

const trigger = () => screen.getByRole('combobox', { name: 'Playback speed' });

describe('Select', () => {
  it('shows the label of the selected item, not its raw value', () => {
    render(<Example />);
    expect(trigger()).toHaveTextContent('1×');
  });

  it('reports collapsed and expanded state on the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    await user.click(trigger());
    expect(await screen.findByRole('listbox')).toBeInTheDocument();
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
  });

  it('marks the selected option for assistive technology', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(trigger());

    expect(await screen.findByRole('option', { name: '1×' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('option', { name: '2×' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });

  it('selects with the pointer, closes and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);

    await user.click(trigger());
    await user.click(await screen.findByRole('option', { name: '2×' }));

    expect(onValueChange).toHaveBeenCalledWith('2', expect.anything());
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger()).toHaveTextContent('2×');
    await waitFor(() => expect(trigger()).toHaveFocus());
  });

  it('opens and selects with the keyboard', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);

    await user.tab();
    expect(trigger()).toHaveFocus();
    await user.keyboard('{Enter}');
    await screen.findByRole('listbox');
    await user.keyboard('{ArrowDown}{Enter}');

    expect(onValueChange).toHaveBeenCalledWith('2', expect.anything());
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  });

  it('closes on Escape without changing the value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);

    await user.click(trigger());
    await screen.findByRole('listbox');
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onValueChange).not.toHaveBeenCalled();
    expect(trigger()).toHaveTextContent('1×');
  });

  it('does not select a disabled option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);

    await user.click(trigger());
    const option = await screen.findByRole('option', { name: '0.5×' });
    expect(option).toHaveAttribute('aria-disabled', 'true');
    await user.click(option);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('shows a placeholder while nothing is selected', () => {
    render(<Example root={{ defaultValue: null }} trigger={{ placeholder: 'Speed' }} />);
    expect(trigger()).toHaveTextContent('Speed');
  });

  it('formats the value with a function child', () => {
    render(<Example trigger={{ children: (value) => `Speed: ${String(value)}` }} />);
    expect(trigger()).toHaveTextContent('Speed: 1');
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ value: '2', onValueChange }} />);
    expect(trigger()).toHaveTextContent('2×');

    await user.click(trigger());
    await user.click(await screen.findByRole('option', { name: '1×' }));
    expect(onValueChange).toHaveBeenCalledWith('1', expect.anything());
    // The parent did not update `value`, so the trigger still shows it.
    expect(trigger()).toHaveTextContent('2×');
  });

  it('does not open when disabled', async () => {
    const user = userEvent.setup();
    render(<Example root={{ disabled: true }} />);

    expect(trigger()).toHaveAttribute('data-disabled');
    await user.click(trigger());
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('submits its value with a form', () => {
    render(
      <form data-testid="form">
        <Example root={{ name: 'speed' }} />
      </form>,
    );
    const data = new FormData(screen.getByTestId('form') as HTMLFormElement);
    expect(data.get('speed')).toBe('1');
  });

  it('is labelled and described by a Field', () => {
    render(
      <Field.Root name="sort">
        <Field.Label>Sort order</Field.Label>
        <Select.Root items={speeds} defaultValue="1">
          <Select.Trigger />
          <Select.Popup>
            <Select.Item value="1">1×</Select.Item>
          </Select.Popup>
        </Select.Root>
        <Field.Description>Applies to the timeline.</Field.Description>
      </Field.Root>,
    );
    const select = screen.getByRole('combobox', { name: 'Sort order' });
    expect(select).toHaveAccessibleDescription('Applies to the timeline.');
  });

  it('names groups by their labels', async () => {
    const user = userEvent.setup();
    render(
      <Select.Root defaultValue="newest">
        <Select.Trigger aria-label="Sort order" />
        <Select.Popup>
          <Select.Group>
            <Select.GroupLabel>By time</Select.GroupLabel>
            <Select.Item value="newest">Newest first</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group>
            <Select.GroupLabel>By cost</Select.GroupLabel>
            <Select.Item value="tokens">Most tokens</Select.Item>
          </Select.Group>
        </Select.Popup>
      </Select.Root>,
    );
    await user.click(screen.getByRole('combobox', { name: 'Sort order' }));
    expect(await screen.findByRole('group', { name: 'By time' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'By cost' })).toBeInTheDocument();
  });

  it('applies size, fullWidth, custom classes and forwards refs', async () => {
    const user = userEvent.setup();
    const triggerRef = React.createRef<HTMLButtonElement>();
    const popupRef = React.createRef<HTMLDivElement>();
    render(
      <Example
        trigger={{ size: 'sm', fullWidth: true, className: 'custom', ref: triggerRef }}
        popup={{ className: 'custom-popup', ref: popupRef }}
      />,
    );
    expect(trigger()).toHaveClass('trigger', 'sm', 'fullWidth', 'custom');
    expect(triggerRef.current).toBe(trigger());

    await user.click(trigger());
    await screen.findByRole('listbox');
    expect(popupRef.current).toHaveClass('popup', 'custom-popup');
  });

  it('defaults to the medium size', () => {
    render(<Example />);
    expect(trigger()).toHaveClass('md');
    expect(trigger()).not.toHaveClass('fullWidth');
  });

  it('has no accessibility violations closed or open', async () => {
    const user = userEvent.setup();
    render(
      <main>
        <Example />
      </main>,
    );
    expect(await getA11yViolations(document.body)).toEqual([]);

    // The list renders in a portal at the end of the body, outside the page's
    // landmarks by design, so the open state is checked on the list itself.
    await user.click(trigger());
    const listbox = await screen.findByRole('listbox');
    expect(await getA11yViolations(listbox.closest('[data-side]') ?? listbox)).toEqual(
      [],
    );
  });
});
