import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Card } from '../Card';
import { Dialog } from '../Dialog';
import { Field } from '../Field';
import { Text } from '../Text';
import { Select } from '.';

const meta = {
  title: 'Components/Select',
  component: Select.Trigger,
  subcomponents: {
    'Select.Root': Select.Root,
    'Select.Popup': Select.Popup,
    'Select.Item': Select.Item,
    'Select.Group': Select.Group,
    'Select.GroupLabel': Select.GroupLabel,
    'Select.Separator': Select.Separator,
  },
  args: { size: 'md', fullWidth: false },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    children: { control: false },
  },
} satisfies Meta<typeof Select.Trigger>;

export default meta;
type Story = StoryObj<typeof meta>;

const speeds = [
  { value: '0.5', label: '0.5×' },
  { value: '1', label: '1×' },
  { value: '1.5', label: '1.5×' },
  { value: '2', label: '2×' },
  { value: '4', label: '4×' },
];

const sorts = [
  { value: 'oldest', label: 'Oldest first' },
  { value: 'newest', label: 'Newest first' },
  { value: 'slowest', label: 'Slowest first' },
  { value: 'tokens', label: 'Most tokens first' },
];

/**
 * Enter, Space or an arrow key opens the list. Arrow keys move, typing a letter
 * jumps to a match, Enter selects, and Escape closes without changing the value.
 */
export const Playground: Story = {
  render: (args) => (
    <Select.Root items={speeds} defaultValue="1">
      <Select.Trigger {...args} aria-label="Playback speed" />
      <Select.Popup>
        {speeds.map((speed) => (
          <Select.Item key={speed.value} value={speed.value}>
            {speed.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  ),
};

/** The three sizes match the heights of Button and Input. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Select.Root key={size} items={speeds} defaultValue="1">
          <Select.Trigger {...args} size={size} aria-label={`Playback speed, ${size}`} />
          <Select.Popup>
            {speeds.map((speed) => (
              <Select.Item key={speed.value} value={speed.value}>
                {speed.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      ))}
    </div>
  ),
};

/**
 * Inside a `Field.Root` the select takes its name from `Field.Label` and its
 * description from `Field.Description`. `fullWidth` fills the field.
 */
export const InAField: Story = {
  args: { fullWidth: true },
  render: (args) => (
    <div style={{ width: 280 }}>
      <Field.Root name="sort">
        <Field.Label>Sort order</Field.Label>
        <Select.Root items={sorts} defaultValue="oldest">
          <Select.Trigger {...args} />
          <Select.Popup>
            {sorts.map((sort) => (
              <Select.Item key={sort.value} value={sort.value}>
                {sort.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
        <Field.Description>Applies to the step timeline.</Field.Description>
      </Field.Root>
    </div>
  ),
};

export const WithPlaceholder: Story = {
  render: (args) => (
    <Select.Root items={sorts}>
      <Select.Trigger {...args} aria-label="Sort order" placeholder="Sort by" />
      <Select.Popup>
        {sorts.map((sort) => (
          <Select.Item key={sort.value} value={sort.value}>
            {sort.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  ),
};

/** The open list. The selected option has a check mark and heavier text. */
export const Open: Story = {
  render: (args) => (
    <div style={{ height: 220 }}>
      <Select.Root items={speeds} defaultValue="1.5" defaultOpen>
        <Select.Trigger {...args} aria-label="Playback speed" />
        <Select.Popup>
          {speeds.map((speed) => (
            <Select.Item
              key={speed.value}
              value={speed.value}
              disabled={speed.value === '4'}
            >
              {speed.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </div>
  ),
};

export const Grouped: Story = {
  render: (args) => (
    <div style={{ height: 280 }}>
      <Select.Root defaultValue="oldest" defaultOpen>
        <Select.Trigger {...args} aria-label="Sort order">
          {(value) => sorts.find((sort) => sort.value === value)?.label}
        </Select.Trigger>
        <Select.Popup>
          <Select.Group>
            <Select.GroupLabel>By time</Select.GroupLabel>
            <Select.Item value="oldest">Oldest first</Select.Item>
            <Select.Item value="newest">Newest first</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group>
            <Select.GroupLabel>By cost</Select.GroupLabel>
            <Select.Item value="slowest">Slowest first</Select.Item>
            <Select.Item value="tokens">Most tokens first</Select.Item>
          </Select.Group>
        </Select.Popup>
      </Select.Root>
    </div>
  ),
};

/** A long list scrolls, and the selected option is scrolled into view on open. */
export const LongList: Story = {
  render: (args) => {
    const zones = Array.from({ length: 30 }, (_, index) => ({
      value: `utc${index - 12}`,
      label: `UTC${index - 12 >= 0 ? '+' : ''}${index - 12}:00`,
    }));
    return (
      <Select.Root items={zones} defaultValue="utc8">
        <Select.Trigger {...args} aria-label="Time zone" />
        <Select.Popup>
          {zones.map((zone) => (
            <Select.Item key={zone.value} value={zone.value}>
              {zone.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    );
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Select.Root items={speeds} defaultValue="1" disabled>
      <Select.Trigger {...args} aria-label="Playback speed" />
      <Select.Popup>
        <Select.Item value="1">1×</Select.Item>
      </Select.Popup>
    </Select.Root>
  ),
};

/** `required` inside a Field shows the error when the form is submitted empty. */
export const Invalid: Story = {
  args: { fullWidth: true },
  render: (args) => (
    <form
      style={{ display: 'grid', gap: 12, width: 280 }}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field.Root name="sort" invalid>
        <Field.Label>Sort order</Field.Label>
        <Select.Root items={sorts} required>
          <Select.Trigger {...args} placeholder="Choose an order" />
          <Select.Popup>
            {sorts.map((sort) => (
              <Select.Item key={sort.value} value={sort.value}>
                {sort.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
        <Field.Error match>Choose a sort order.</Field.Error>
      </Field.Root>
    </form>
  ),
};

/** A select inside a dialog opens above it. */
export const InsideADialog: Story = {
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Playback settings
      </Dialog.Trigger>
      <Dialog.Popup size="sm">
        <Dialog.Header>
          <Dialog.Title>Playback settings</Dialog.Title>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body>
          <Field.Root name="speed">
            <Field.Label>Speed</Field.Label>
            <Select.Root items={speeds} defaultValue="1">
              <Select.Trigger {...args} fullWidth />
              <Select.Popup>
                {speeds.map((speed) => (
                  <Select.Item key={speed.value} value={speed.value}>
                    {speed.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
          </Field.Root>
        </Dialog.Body>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/**
 * The list renders outside the card, at the end of the page, so a card that clips
 * its content or scrolls does not cut it off. It still follows the trigger when
 * the card scrolls, and flips above when there is no room below.
 */
export const InsideACard: Story = {
  args: { fullWidth: true },
  render: (args) => (
    <Card.Root style={{ width: 300, maxHeight: 220, overflow: 'auto' }}>
      <Card.Header>
        <Card.Title>Timeline</Card.Title>
        <Card.Description>How steps are ordered and replayed.</Card.Description>
      </Card.Header>
      <Card.Body>
        <div style={{ display: 'grid', gap: 16 }}>
          <Field.Root name="sort">
            <Field.Label>Sort order</Field.Label>
            <Select.Root items={sorts} defaultValue="oldest">
              <Select.Trigger {...args} />
              <Select.Popup>
                {sorts.map((sort) => (
                  <Select.Item key={sort.value} value={sort.value}>
                    {sort.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
          </Field.Root>
          <Field.Root name="speed">
            <Field.Label>Playback speed</Field.Label>
            <Select.Root items={speeds} defaultValue="1">
              <Select.Trigger {...args} />
              <Select.Popup>
                {speeds.map((speed) => (
                  <Select.Item key={speed.value} value={speed.value}>
                    {speed.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
          </Field.Root>
        </div>
      </Card.Body>
    </Card.Root>
  ),
};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [value, setValue] = React.useState<string | null>('1');
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <Select.Root items={speeds} value={value} onValueChange={setValue}>
          <Select.Trigger {...args} aria-label="Playback speed" />
          <Select.Popup>
            {speeds.map((speed) => (
              <Select.Item key={speed.value} value={speed.value}>
                {speed.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
        <Text size="sm" tone="muted">
          Value: {value}
        </Text>
      </div>
    );
  },
};
