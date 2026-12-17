import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Text } from '../Text';
import { Tabs } from '.';

const meta = {
  title: 'Components/Tabs',
  component: Tabs.Root,
  subcomponents: {
    'Tabs.List': Tabs.List,
    'Tabs.Tab': Tabs.Tab,
    'Tabs.Panel': Tabs.Panel,
  },
  args: { defaultValue: 'input' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 420, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const code: React.CSSProperties = {
  margin: 0,
  padding: 12,
  borderRadius: 6,
  background: 'var(--ds-color-bg-subtle)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  overflowX: 'auto',
};

const Panels = () => (
  <>
    <Tabs.Panel value="input">
      <pre style={code}>{'{ "query": "weather in Lisbon" }'}</pre>
    </Tabs.Panel>
    <Tabs.Panel value="output">
      <pre style={code}>{'{ "temp_c": 19, "sky": "clear" }'}</pre>
    </Tabs.Panel>
    <Tabs.Panel value="raw">
      <pre style={code}>{'POST /v1/tools/get_weather 200 OK'}</pre>
    </Tabs.Panel>
  </>
);

/** Arrow keys move between tabs. Enter or Space selects the focused tab. */
export const Playground: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data">
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">Output</Tabs.Tab>
        <Tabs.Tab value="raw">Raw</Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/** Sizes share the control heights used by buttons and inputs. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 32 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs.Root key={size} {...args}>
          <Tabs.List aria-label={`Step data, ${size}`} size={size}>
            <Tabs.Tab value="input">Input</Tabs.Tab>
            <Tabs.Tab value="output">Output</Tabs.Tab>
            <Tabs.Tab value="raw">Raw</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="input">
            <Text size="sm" tone="muted">
              Size {size}
            </Text>
          </Tabs.Panel>
          <Tabs.Panel value="output">
            <Text size="sm" tone="muted">
              Output
            </Text>
          </Tabs.Panel>
          <Tabs.Panel value="raw">
            <Text size="sm" tone="muted">
              Raw
            </Text>
          </Tabs.Panel>
        </Tabs.Root>
      ))}
    </div>
  ),
};

/** Tabs share the width equally, which gives larger touch targets on phones. */
export const FullWidth: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data" fullWidth>
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">Output</Tabs.Tab>
        <Tabs.Tab value="raw">Raw</Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/** A disabled tab is skipped by clicks but stays in the arrow-key order, so it can be discovered. */
export const WithDisabledTab: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data">
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output" disabled>
          Output
        </Tabs.Tab>
        <Tabs.Tab value="raw">Raw</Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/**
 * With `activateOnFocus`, arrow keys select as they move. Use it when panels render
 * instantly. Leave it off when showing a panel is slow or loads data.
 */
export const ActivateOnFocus: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data" activateOnFocus>
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">Output</Tabs.Tab>
        <Tabs.Tab value="raw">Raw</Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/**
 * A count badge shows only the number. The word inside it is read out by screen
 * readers, so the tab is announced as "Output 3 items". Large counts are shortened.
 */
export const WithCounts: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data">
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">
          Output
          <Badge size="sm" variant="accent" count={3}>
            items
          </Badge>
        </Tabs.Tab>
        <Tabs.Tab value="raw">
          Raw
          <Badge size="sm" count={12480}>
            lines
          </Badge>
        </Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/** Up and Down arrows move between tabs, and the indicator sits on the inner edge. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Step data">
        <Tabs.Tab value="input">Input</Tabs.Tab>
        <Tabs.Tab value="output">Output</Tabs.Tab>
        <Tabs.Tab value="raw">Raw</Tabs.Tab>
      </Tabs.List>
      <Panels />
    </Tabs.Root>
  ),
};

/** When the tabs do not fit, the list scrolls sideways and the focused tab scrolls into view. */
export const Overflowing: Story = {
  args: { defaultValue: 'summary' },
  decorators: [
    (Story) => (
      <div style={{ width: 260 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => {
    const tabs = ['Summary', 'Input', 'Output', 'Raw', 'Timing', 'Tokens', 'Errors'];
    return (
      <Tabs.Root {...args}>
        <Tabs.List aria-label="Step data">
          {tabs.map((label) => (
            <Tabs.Tab key={label} value={label.toLowerCase()}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {tabs.map((label) => (
          <Tabs.Panel key={label} value={label.toLowerCase()}>
            <Text size="sm">{label} panel</Text>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    );
  },
};

export const Controlled: Story = {
  render: function ControlledStory() {
    const [value, setValue] = React.useState<string>('output');
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <Tabs.Root value={value} onValueChange={(next) => setValue(String(next))}>
          <Tabs.List aria-label="Step data">
            <Tabs.Tab value="input">Input</Tabs.Tab>
            <Tabs.Tab value="output">Output</Tabs.Tab>
            <Tabs.Tab value="raw">Raw</Tabs.Tab>
          </Tabs.List>
          <Panels />
        </Tabs.Root>
        <Text size="sm" tone="muted">
          Selected value: {value}
        </Text>
      </div>
    );
  },
};
