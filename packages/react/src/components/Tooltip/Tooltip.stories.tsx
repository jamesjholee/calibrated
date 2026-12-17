import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Text } from '../Text';
import { Tooltip } from '.';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip.Popup,
  subcomponents: {
    'Tooltip.Provider': Tooltip.Provider,
    'Tooltip.Root': Tooltip.Root,
    'Tooltip.Trigger': Tooltip.Trigger,
  },
  args: { side: 'top', align: 'center', arrow: false },
  argTypes: {
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    arrow: { control: 'boolean' },
  },
} satisfies Meta<typeof Tooltip.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Makes the default button trigger look like the text around it. */
const plainTrigger: React.CSSProperties = {
  padding: 0,
  border: 0,
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  cursor: 'default',
};

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
    </svg>
  );
}

/**
 * Opens on hover after a short delay and at once on keyboard focus. Escape closes
 * it, and the pointer can move onto the tooltip without closing it.
 */
export const Playground: Story = {
  render: (args) => (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Button variant="secondary" />}>Replay</Tooltip.Trigger>
      <Tooltip.Popup {...args}>Replay this run from the first step</Tooltip.Popup>
    </Tooltip.Root>
  ),
};

/**
 * On an icon-only button the tooltip shows the label to sighted users, but it does
 * not name the button. The button still needs its own `aria-label`.
 */
export const IconButton: Story = {
  render: (args) => (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger
        aria-label="Copy run ID"
        render={<Button variant="ghost" size="sm" />}
      >
        <CopyIcon />
      </Tooltip.Trigger>
      <Tooltip.Popup {...args}>Copy run ID</Tooltip.Popup>
    </Tooltip.Root>
  ),
};

/** Held open here so all four sides show at once. */
export const Sides: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 96, padding: 48 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip.Root key={side} open>
          <Tooltip.Trigger render={<Button variant="secondary" size="sm" />}>
            {side}
          </Tooltip.Trigger>
          <Tooltip.Popup {...args} side={side}>
            On the {side}
          </Tooltip.Popup>
        </Tooltip.Root>
      ))}
    </div>
  ),
};

export const WithArrow: Story = {
  args: { arrow: true },
  render: (args) => (
    <div style={{ display: 'flex', gap: 96, padding: 48 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip.Root key={side} open>
          <Tooltip.Trigger render={<Button variant="secondary" size="sm" />}>
            {side}
          </Tooltip.Trigger>
          <Tooltip.Popup {...args} side={side}>
            On the {side}
          </Tooltip.Popup>
        </Tooltip.Root>
      ))}
    </div>
  ),
};

/**
 * A short time with the exact one in the tooltip. Text is not focusable, so the
 * trigger stays a button, styled to look like text, which keeps it reachable by
 * keyboard.
 */
export const ExactTimestamp: Story = {
  render: (args) => (
    <Text size="sm">
      Started{' '}
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger style={{ ...plainTrigger, textDecoration: 'underline dotted' }}>
          <time dateTime="2026-12-16T12:04:31.220Z">2 min ago</time>
        </Tooltip.Trigger>
        <Tooltip.Popup {...args}>16 Dec 2026, 12:04:31.220 UTC</Tooltip.Popup>
      </Tooltip.Root>
    </Text>
  ),
};

/**
 * The full value behind text that is cut short. Long content wraps at the
 * tooltip's maximum width.
 */
export const TruncatedText: Story = {
  render: (args) => (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger
        style={{
          ...plainTrigger,
          display: 'block',
          width: 180,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontFamily: 'var(--ds-font-mono)',
          fontSize: 13,
        }}
      >
        run_01JF8Z3K7Q9X2M4N6P8R0T2V4W6Y8A0C
      </Tooltip.Trigger>
      <Tooltip.Popup {...args} side="bottom" align="start">
        run_01JF8Z3K7Q9X2M4N6P8R0T2V4W6Y8A0C
      </Tooltip.Popup>
    </Tooltip.Root>
  ),
};

/** The exact number behind a shortened Badge count. */
export const ExactCount: Story = {
  render: (args) => (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger
        style={{ ...plainTrigger, display: 'inline-flex', borderRadius: 999 }}
      >
        <Badge count={12480}>tokens</Badge>
      </Tooltip.Trigger>
      <Tooltip.Popup {...args}>12,480 tokens</Tooltip.Popup>
    </Tooltip.Root>
  ),
};

/**
 * Inside a `Tooltip.Provider`, once one tooltip has shown, moving to a neighbour
 * opens the next one at once. `delay` on the provider sets the delay for all.
 */
export const GroupedToolbar: Story = {
  render: (args) => (
    <Tooltip.Provider delay={300}>
      <div style={{ display: 'flex', gap: 4 }}>
        {['Step back', 'Play', 'Step forward'].map((label) => (
          <Tooltip.Root key={label}>
            <Tooltip.Trigger render={<Button variant="ghost" size="sm" />}>
              {label}
            </Tooltip.Trigger>
            <Tooltip.Popup {...args}>{label} (shortcut shown here)</Tooltip.Popup>
          </Tooltip.Root>
        ))}
      </div>
    </Tooltip.Provider>
  ),
};

/** `delay` and `closeDelay` on the trigger, in milliseconds. The default delay is 600. */
export const Delays: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Tooltip.Root>
        <Tooltip.Trigger delay={0} render={<Button variant="secondary" size="sm" />}>
          No delay
        </Tooltip.Trigger>
        <Tooltip.Popup {...args}>Opens at once</Tooltip.Popup>
      </Tooltip.Root>
      <Tooltip.Root>
        <Tooltip.Trigger
          delay={1000}
          closeDelay={300}
          render={<Button variant="secondary" size="sm" />}
        >
          Slow
        </Tooltip.Trigger>
        <Tooltip.Popup {...args}>Opens after a second, lingers a little</Tooltip.Popup>
      </Tooltip.Root>
    </div>
  ),
};

/**
 * A disabled button gets no hover or focus events, so it cannot show a tooltip.
 * Add `focusableWhenDisabled` to the Button: it stays disabled but can be focused
 * and hovered, which lets the tooltip explain why.
 */
export const OnDisabledButton: Story = {
  render: (args) => (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger render={<Button disabled focusableWhenDisabled />}>
        Replay
      </Tooltip.Trigger>
      <Tooltip.Popup {...args}>Add an API key in settings to replay runs</Tooltip.Popup>
    </Tooltip.Root>
  ),
};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <Tooltip.Root open={open} onOpenChange={setOpen}>
          <Tooltip.Trigger render={<Button variant="secondary" />}>
            Hover or focus me
          </Tooltip.Trigger>
          <Tooltip.Popup {...args}>Controlled tooltip</Tooltip.Popup>
        </Tooltip.Root>
        <Text size="sm" tone="muted">
          Tooltip is {open ? 'open' : 'closed'}
        </Text>
      </div>
    );
  },
};
