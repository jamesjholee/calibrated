import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Tabs } from '.';

type ExampleProps = {
  root?: React.ComponentProps<typeof Tabs.Root>;
  list?: React.ComponentProps<typeof Tabs.List>;
  rawDisabled?: boolean;
};

function Example({ root, list, rawDisabled = false }: ExampleProps) {
  return (
    <Tabs.Root defaultValue="input" {...root}>
      <Tabs.List aria-label="Step data" {...list}>
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">Output</Tabs.Tab>
        <Tabs.Tab value="raw" disabled={rawDisabled}>
          Raw
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="input">Input panel</Tabs.Panel>
      <Tabs.Panel value="output">Output panel</Tabs.Panel>
      <Tabs.Panel value="raw">Raw panel</Tabs.Panel>
    </Tabs.Root>
  );
}

const tab = (name: string) => screen.getByRole('tab', { name });

describe('Tabs', () => {
  it('exposes a labelled tablist with the default tab selected', () => {
    render(<Example />);
    expect(screen.getByRole('tablist', { name: 'Step data' })).toBeInTheDocument();
    expect(tab('Input')).toHaveAttribute('aria-selected', 'true');
    expect(tab('Output')).toHaveAttribute('aria-selected', 'false');
  });

  it('shows only the selected panel and names it after its tab', () => {
    render(<Example />);
    expect(screen.getByRole('tabpanel', { name: 'Input' })).toHaveTextContent(
      'Input panel',
    );
    expect(screen.queryByText('Output panel')).not.toBeInTheDocument();
  });

  it('selects a tab on click', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(tab('Output'));
    expect(tab('Output')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Output' })).toHaveTextContent(
      'Output panel',
    );
    expect(screen.queryByText('Input panel')).not.toBeInTheDocument();
  });

  it('is a single tab stop: Tab moves from the selected tab into the panel', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    expect(tab('Input')).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('tabpanel')).toHaveFocus();
  });

  it('moves focus with arrow keys and selects with Enter or Space', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(tab('Output')).toHaveFocus();
    // Focus alone does not change the selection by default.
    expect(tab('Input')).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Enter}');
    expect(tab('Output')).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowRight} ');
    expect(tab('Raw')).toHaveAttribute('aria-selected', 'true');
  });

  it('wraps at the ends and supports Home and End', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    await user.keyboard('{ArrowLeft}');
    expect(tab('Raw')).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(tab('Input')).toHaveFocus();
    await user.keyboard('{End}');
    expect(tab('Raw')).toHaveFocus();
    await user.keyboard('{Home}');
    expect(tab('Input')).toHaveFocus();
  });

  it('selects as focus moves when activateOnFocus is set', async () => {
    const user = userEvent.setup();
    render(<Example list={{ activateOnFocus: true }} />);

    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(tab('Output')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Output panel');
  });

  it('does not select a disabled tab', async () => {
    const user = userEvent.setup();
    render(<Example rawDisabled />);

    await user.click(tab('Raw'));
    expect(tab('Raw')).toHaveAttribute('aria-selected', 'false');
    expect(tab('Raw')).toHaveAttribute('aria-disabled', 'true');
    expect(tab('Input')).toHaveAttribute('aria-selected', 'true');
  });

  it('keeps a disabled tab reachable by arrow keys so it can be discovered', async () => {
    const user = userEvent.setup();
    render(<Example rawDisabled />);

    await user.tab();
    await user.keyboard('{End}');
    expect(tab('Raw')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(tab('Raw')).toHaveAttribute('aria-selected', 'false');
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example root={{ value: 'output', onValueChange }} />);

    expect(tab('Output')).toHaveAttribute('aria-selected', 'true');
    await user.click(tab('Raw'));
    expect(onValueChange).toHaveBeenCalledWith('raw', expect.anything());
    // The parent did not update `value`, so the selection stays put.
    expect(tab('Output')).toHaveAttribute('aria-selected', 'true');
  });

  it('reports vertical orientation and switches to up and down arrows', async () => {
    const user = userEvent.setup();
    render(<Example root={{ orientation: 'vertical' }} />);

    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    await user.tab();
    await user.keyboard('{ArrowDown}');
    expect(tab('Output')).toHaveFocus();
  });

  it('keeps hidden panels in the page when keepMounted is set', () => {
    render(
      <Tabs.Root defaultValue="a">
        <Tabs.List aria-label="Example">
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b" keepMounted>
          Panel B
        </Tabs.Panel>
      </Tabs.Root>,
    );
    expect(screen.getByText('Panel B')).not.toBeVisible();
  });

  it('forwards refs and merges class names on every part', () => {
    const rootRef = React.createRef<HTMLDivElement>();
    const tabRef = React.createRef<HTMLButtonElement>();
    render(
      <Tabs.Root ref={rootRef} defaultValue="a" className="custom-root">
        <Tabs.List aria-label="Example" size="sm" fullWidth className="custom-list">
          <Tabs.Tab ref={tabRef} value="a" className="custom-tab">
            A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a" className="custom-panel">
          Panel A
        </Tabs.Panel>
      </Tabs.Root>,
    );
    expect(rootRef.current).toHaveClass('root', 'custom-root');
    expect(screen.getByRole('tablist')).toHaveClass(
      'list',
      'sm',
      'fullWidth',
      'custom-list',
    );
    expect(tabRef.current).toBe(tab('A'));
    expect(tabRef.current).toHaveClass('tab', 'custom-tab');
    expect(screen.getByRole('tabpanel')).toHaveClass('panel', 'custom-panel');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Example rawDisabled />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
