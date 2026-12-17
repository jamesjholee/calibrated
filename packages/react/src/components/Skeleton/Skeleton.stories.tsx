import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { VisuallyHidden } from '../VisuallyHidden';
import { Skeleton } from '.';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { shape: 'text', lines: 1 },
  argTypes: {
    shape: { control: 'inline-radio', options: ['text', 'rect', 'circle'] },
    lines: { control: { type: 'number', min: 1, max: 8 } },
    width: { control: 'text' },
    height: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** With reduced motion turned on, the placeholder stays still. */
export const Playground: Story = {};

export const Shapes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Skeleton {...args} shape="text" />
      <Skeleton {...args} shape="rect" height={80} />
      <Skeleton {...args} shape="circle" />
    </div>
  ),
};

/** A text line follows the font size around it, so it lines up with real text. */
export const TextSizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ fontSize: 'var(--ds-font-size-2xl)' }}>
        <Skeleton {...args} width="50%" />
      </div>
      <div style={{ fontSize: 'var(--ds-font-size-md)' }}>
        <Skeleton {...args} lines={3} />
      </div>
      <div style={{ fontSize: 'var(--ds-font-size-xs)' }}>
        <Skeleton {...args} width="30%" />
      </div>
    </div>
  ),
};

export const Lines: Story = {
  args: { lines: 4 },
};

/**
 * A loading timeline. The list is marked `aria-busy`, and one visually hidden
 * line tells screen reader users what is loading; the skeletons are decoration.
 */
export const LoadingList: Story = {
  render: () => (
    <section aria-label="Steps" aria-busy="true" style={{ display: 'grid', gap: 16 }}>
      <VisuallyHidden>Loading steps</VisuallyHidden>
      {[0, 1, 2].map((row) => (
        <div key={row} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Skeleton shape="circle" width={32} height={32} />
          <div style={{ flex: 1, fontSize: 'var(--ds-font-size-sm)' }}>
            <Skeleton width="40%" />
            <Skeleton width="75%" />
          </div>
        </div>
      ))}
    </section>
  ),
};

export const InACard: Story = {
  render: () => (
    <Card.Root aria-busy="true">
      <Card.Header>
        <VisuallyHidden>Loading run summary</VisuallyHidden>
        <div style={{ fontSize: 'var(--ds-font-size-lg)' }}>
          <Skeleton width="55%" />
        </div>
      </Card.Header>
      <Card.Body>
        <Skeleton lines={3} />
        <Skeleton shape="rect" height={96} style={{ marginTop: 12 }} />
      </Card.Body>
    </Card.Root>
  ),
};
