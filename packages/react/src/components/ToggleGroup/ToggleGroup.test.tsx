import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { ToggleGroup } from '.';

type ExampleProps = Partial<React.ComponentProps<typeof ToggleGroup.Root>>;

function Example(props: ExampleProps) {
  return (
    <ToggleGroup.Root aria-label="Step status" {...props}>
      <ToggleGroup.Item value="ok">Succeeded</ToggleGroup.Item>
      <ToggleGroup.Item value="failed">Failed</ToggleGroup.Item>
      <ToggleGroup.Item value="running" disabled>
        Running
      </ToggleGroup.Item>
      <ToggleGroup.Item value="skipped">Skipped</ToggleGroup.Item>
    </ToggleGroup.Root>
  );
}

const item = (name: string) => screen.getByRole('button', { name });

describe('ToggleGroup', () => {
  it('renders a named group of buttons', () => {
    render(<Example />);
    expect(screen.getByRole('group', { name: 'Step status' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(4);
  });

  it('exposes pressed state to assistive technology', async () => {
    const user = userEvent.setup();
    render(<Example defaultValue={['ok']} />);

    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'true');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'false');

    await user.click(item('Failed'));
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'true');
    expect(item('Failed')).toHaveAttribute('data-pressed');
  });

  it('allows one pressed item at a time by default', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example defaultValue={['ok']} onValueChange={onValueChange} />);

    await user.click(item('Failed'));
    expect(onValueChange).toHaveBeenLastCalledWith(['failed'], expect.anything());
    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'false');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'true');
  });

  it('can be emptied in single mode by pressing the pressed item', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example defaultValue={['ok']} onValueChange={onValueChange} />);

    await user.click(item('Succeeded'));
    expect(onValueChange).toHaveBeenLastCalledWith([], expect.anything());
    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'false');
  });

  it('allows several pressed items with multiple', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example multiple defaultValue={['ok']} onValueChange={onValueChange} />);

    await user.click(item('Failed'));
    expect(onValueChange).toHaveBeenLastCalledWith(['ok', 'failed'], expect.anything());
    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'true');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'true');

    await user.click(item('Succeeded'));
    expect(onValueChange).toHaveBeenLastCalledWith(['failed'], expect.anything());
  });

  it('is one Tab stop, with arrow keys moving between items', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Example />
        <button>After</button>
      </>,
    );
    await user.tab();
    expect(item('Succeeded')).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(item('Failed')).toHaveFocus();
    // Moving focus does not press anything.
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'false');

    await user.keyboard('{End}');
    expect(item('Skipped')).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(item('Succeeded')).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('toggles with Space and Enter', async () => {
    const user = userEvent.setup();
    render(<Example multiple />);

    await user.tab();
    await user.keyboard(' ');
    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{ArrowRight}{Enter}');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{Enter}');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'false');
  });

  it('does not press a disabled item', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);

    await user.click(item('Running'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(item('Running')).toHaveAttribute('aria-pressed', 'false');
  });

  it('disables every item when the group is disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example disabled onValueChange={onValueChange} />);

    await user.click(item('Failed'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('group')).toHaveAttribute('data-disabled');
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example value={['ok']} onValueChange={onValueChange} />);

    await user.click(item('Failed'));
    expect(onValueChange).toHaveBeenCalledWith(['failed'], expect.anything());
    // The parent did not update `value`, so nothing changes.
    expect(item('Succeeded')).toHaveAttribute('aria-pressed', 'true');
    expect(item('Failed')).toHaveAttribute('aria-pressed', 'false');
  });

  it('applies size, fullWidth, orientation, custom classes and forwards refs', () => {
    const rootRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLButtonElement>();
    render(
      <ToggleGroup.Root
        ref={rootRef}
        aria-label="View"
        size="sm"
        fullWidth
        orientation="vertical"
        className="custom"
      >
        <ToggleGroup.Item ref={itemRef} value="list" className="custom-item">
          List
        </ToggleGroup.Item>
      </ToggleGroup.Root>,
    );
    const group = screen.getByRole('group', { name: 'View' });
    expect(group).toHaveClass('root', 'sm', 'fullWidth', 'custom');
    expect(group).toHaveAttribute('data-orientation', 'vertical');
    expect(rootRef.current).toBe(group);
    expect(itemRef.current).toHaveClass('item', 'custom-item');
  });

  it('defaults to the medium size', () => {
    render(<Example />);
    expect(screen.getByRole('group')).toHaveClass('md');
    expect(screen.getByRole('group')).not.toHaveClass('fullWidth');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Example multiple defaultValue={['ok', 'failed']} />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
