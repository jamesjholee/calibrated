import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Text } from '../Text';
import { Collapsible } from '.';

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible.Root,
  subcomponents: {
    'Collapsible.Trigger': Collapsible.Trigger,
    'Collapsible.Panel': Collapsible.Panel,
  },
  args: { defaultOpen: false, disabled: false },
  decorators: [
    (Story) => (
      <div style={{ width: 360, minHeight: 200 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Collapsible.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const code: React.CSSProperties = {
  margin: 0,
  padding: 12,
  borderRadius: 6,
  background: 'var(--ds-color-bg-subtle)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
};

const output = JSON.stringify(
  {
    city: 'Lisbon',
    temp_c: 19,
    sky: 'clear',
    wind_kph: 12,
    humidity: 0.61,
    source: 'station-0042',
  },
  null,
  2,
);

/**
 * Enter or Space on the trigger opens and closes the panel. The trigger tells
 * screen readers whether it is expanded, and the chevron turns to show it.
 */
export const Playground: Story = {
  render: (args) => (
    <Collapsible.Root {...args}>
      <Collapsible.Trigger>Tool output</Collapsible.Trigger>
      <Collapsible.Panel>
        <pre style={code}>{output}</pre>
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};

export const DefaultOpen: Story = {
  args: { defaultOpen: true },
  render: Playground.render,
};

/** The trigger can hold more than text. It all becomes the button's name. */
export const WithMeta: Story = {
  render: (args) => (
    <Collapsible.Root {...args}>
      <Collapsible.Trigger>
        <span
          style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          Tool input
          <Badge count={1240}>characters</Badge>
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <pre style={code}>{output}</pre>
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};

/** Several in a column, each opening on its own. */
export const Stacked: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 4 }}>
      {['Input', 'Output', 'Raw response'].map((label, index) => (
        <Collapsible.Root key={label} {...args} defaultOpen={index === 0}>
          <Collapsible.Trigger>{label}</Collapsible.Trigger>
          <Collapsible.Panel>
            <pre style={code}>{output}</pre>
          </Collapsible.Panel>
        </Collapsible.Root>
      ))}
    </div>
  ),
};

/**
 * `hiddenUntilFound` keeps the content in the page while closed, so the browser's
 * find-in-page search can find it and open the panel.
 */
export const FindInPage: Story = {
  render: (args) => (
    <Collapsible.Root {...args}>
      <Collapsible.Trigger>Raw response</Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound>
        <pre style={code}>{output}</pre>
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: Playground.render,
};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <Collapsible.Root {...args} open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger>
            {open ? 'Hide output' : 'Show output'}
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <pre style={code}>{output}</pre>
          </Collapsible.Panel>
        </Collapsible.Root>
        <Text size="sm" tone="muted">
          Panel is {open ? 'open' : 'closed'}
        </Text>
      </div>
    );
  },
};
