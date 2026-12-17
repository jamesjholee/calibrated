import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Text } from '../Text';
import { ToggleGroup } from '.';

const meta = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup.Root,
  subcomponents: { 'ToggleGroup.Item': ToggleGroup.Item },
  args: { size: 'md', multiple: false, fullWidth: false, disabled: false },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof ToggleGroup.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const statuses = ['Succeeded', 'Failed', 'Running', 'Skipped'];

/**
 * Tab moves into the group once, the arrow keys move between items, and Space or
 * Enter presses. A pressed item has a raised surface and a border.
 */
export const Playground: Story = {
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Step status" defaultValue={['succeeded']}>
      {statuses.map((status) => (
        <ToggleGroup.Item key={status} value={status.toLowerCase()}>
          {status}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  ),
};

/**
 * The default. Pressing an item releases the others. Pressing the pressed item
 * again releases it, so the value can be empty.
 */
export const Single: Story = {
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Step status" defaultValue={['failed']}>
      {statuses.map((status) => (
        <ToggleGroup.Item key={status} value={status.toLowerCase()}>
          {status}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  ),
};

/** `multiple` lets any number of items be pressed. */
export const Multiple: Story = {
  args: { multiple: true },
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Step types" defaultValue={['model', 'tool']}>
      <ToggleGroup.Item value="model">Model</ToggleGroup.Item>
      <ToggleGroup.Item value="tool">Tool</ToggleGroup.Item>
      <ToggleGroup.Item value="retrieval">Retrieval</ToggleGroup.Item>
      <ToggleGroup.Item value="error">Error</ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
};

/** The whole group is 32, 40 or 48 pixels tall, like Button and Input. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <ToggleGroup.Root
          key={size}
          {...args}
          size={size}
          aria-label={`Step status, ${size}`}
          defaultValue={['failed']}
        >
          {statuses.map((status) => (
            <ToggleGroup.Item key={status} value={status.toLowerCase()}>
              {status}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      ))}
    </div>
  ),
};

/** Filters with a count on each item. The count is part of the button's name. */
export const WithCounts: Story = {
  args: { multiple: true },
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Step types" defaultValue={['tool']}>
      <ToggleGroup.Item value="model">
        Model <Badge count={8}>steps</Badge>
      </ToggleGroup.Item>
      <ToggleGroup.Item value="tool">
        Tool <Badge count={12480}>steps</Badge>
      </ToggleGroup.Item>
      <ToggleGroup.Item value="error">
        Error{' '}
        <Badge count={3} variant="danger">
          steps
        </Badge>
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
};

function ListIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2.5 4h11M2.5 8h11M2.5 12h11" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
    </svg>
  );
}

/** Icon-only items need an `aria-label` each. */
export const IconOnly: Story = {
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Layout" defaultValue={['list']}>
      <ToggleGroup.Item value="list" aria-label="List">
        <ListIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="grid" aria-label="Grid">
        <GridIcon />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
};

/** `fullWidth` fills the container and shares the width between the items. */
export const FullWidth: Story = {
  args: { fullWidth: true },
  render: (args) => (
    <div style={{ width: 360 }}>
      <ToggleGroup.Root {...args} aria-label="Detail view" defaultValue={['input']}>
        <ToggleGroup.Item value="input">Input</ToggleGroup.Item>
        <ToggleGroup.Item value="output">Output</ToggleGroup.Item>
        <ToggleGroup.Item value="raw">Raw</ToggleGroup.Item>
      </ToggleGroup.Root>
    </div>
  ),
};

/** In a narrow space the items wrap onto more lines. */
export const Wrapping: Story = {
  args: { multiple: true },
  render: (args) => (
    <div style={{ width: 240 }}>
      <ToggleGroup.Root
        {...args}
        aria-label="Step types"
        defaultValue={['model', 'error']}
      >
        {['Model', 'Tool', 'Retrieval', 'Handoff', 'Guardrail', 'Error'].map((type) => (
          <ToggleGroup.Item key={type} value={type.toLowerCase()}>
            {type}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <ToggleGroup.Root {...args} aria-label="Step status" defaultValue={['failed']}>
      {statuses.map((status) => (
        <ToggleGroup.Item key={status} value={status.toLowerCase()}>
          {status}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  ),
};

/** One disabled item, then a whole disabled group. */
export const Disabled: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <ToggleGroup.Root {...args} aria-label="Step status" defaultValue={['succeeded']}>
        <ToggleGroup.Item value="succeeded">Succeeded</ToggleGroup.Item>
        <ToggleGroup.Item value="failed" disabled>
          Failed
        </ToggleGroup.Item>
        <ToggleGroup.Item value="running">Running</ToggleGroup.Item>
      </ToggleGroup.Root>
      <ToggleGroup.Root
        {...args}
        disabled
        aria-label="Step status, disabled"
        defaultValue={['succeeded']}
      >
        <ToggleGroup.Item value="succeeded">Succeeded</ToggleGroup.Item>
        <ToggleGroup.Item value="failed">Failed</ToggleGroup.Item>
        <ToggleGroup.Item value="running">Running</ToggleGroup.Item>
      </ToggleGroup.Root>
    </div>
  ),
};

/**
 * `value` is always an array. To keep one item pressed at all times in single
 * mode, ignore the change that would empty it.
 */
export const ControlledAlwaysOne: Story = {
  render: function ControlledStory(args) {
    const [value, setValue] = React.useState(['all']);
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <ToggleGroup.Root
          {...args}
          aria-label="Step status"
          value={value}
          onValueChange={(next) => {
            if (next.length > 0) setValue(next);
          }}
        >
          <ToggleGroup.Item value="all">All</ToggleGroup.Item>
          <ToggleGroup.Item value="succeeded">Succeeded</ToggleGroup.Item>
          <ToggleGroup.Item value="failed">Failed</ToggleGroup.Item>
        </ToggleGroup.Root>
        <Text size="sm" tone="muted">
          Value: {JSON.stringify(value)}
        </Text>
      </div>
    );
  },
};
