import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '.';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: { children: 'Senior frontend engineer based in New York City.' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['default', 'muted', 'danger'] },
    weight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold'] },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Text key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

export const TonesAndWeights: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Text>Default tone, regular weight</Text>
      <Text tone="muted">Muted tone for supporting text</Text>
      <Text tone="danger">Danger tone for errors</Text>
      <Text weight="medium">Medium weight</Text>
      <Text weight="semibold">Semibold weight</Text>
      <Text as="span" size="sm" mono tone="muted">
        JHL-004 · Dec 2026
      </Text>
    </div>
  ),
};

export const Truncated: Story = {
  args: { truncate: true },
  decorators: [
    (Story) => (
      <div style={{ width: 220 }}>
        <Story />
      </div>
    ),
  ],
};
