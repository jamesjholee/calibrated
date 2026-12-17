import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Text } from '../Text';
import { Spinner } from '.';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  args: { size: 'md', label: 'Loading' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The label is not visible. It is announced to screen readers when the spinner
 * appears. With reduced motion turned on, the ring fades in and out and does not
 * turn.
 */
export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <Spinner {...args} size="sm" label="Loading, small" />
      <Spinner {...args} size="md" label="Loading, medium" />
      <Spinner {...args} size="lg" label="Loading, large" />
    </div>
  ),
};

/** The spinner takes the color of the text around it. */
export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <span style={{ color: 'var(--ds-color-fg-default)' }}>
        <Spinner {...args} label="Loading, default" />
      </span>
      <span style={{ color: 'var(--ds-color-fg-muted)' }}>
        <Spinner {...args} label="Loading, muted" />
      </span>
      <span style={{ color: 'var(--ds-color-accent-fg)' }}>
        <Spinner {...args} label="Loading, accent" />
      </span>
    </div>
  ),
};

/** Next to visible text, the text can be the label. */
export const WithText: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Spinner {...args} size="sm" label="Loading steps" />
      <Text size="sm" tone="muted" aria-hidden="true">
        Loading steps…
      </Text>
    </div>
  ),
};

/**
 * Button's `loading` prop draws the same ring, sized to the button's text. The
 * button reports that it is busy itself, so the ring is decoration there.
 */
export const SharedWithButton: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Spinner {...args} size="sm" />
      <Button loading size="sm">
        Small
      </Button>
      <Button loading>Medium</Button>
      <Button loading variant="secondary" size="lg">
        Large
      </Button>
    </div>
  ),
};
