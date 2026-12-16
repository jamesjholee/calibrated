import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '.';

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  parameters: { layout: 'padded' },
  argTypes: {
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16] },
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

const cells = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      style={{
        padding: 24,
        borderRadius: 6,
        background: 'var(--ds-color-bg-subtle)',
        fontSize: 14,
        textAlign: 'center',
      }}
    >
      {index + 1}
    </div>
  ));

export const FixedColumns: Story = {
  args: { columns: 3, gap: 4 },
  render: (args) => <Grid {...args}>{cells(6)}</Grid>,
};

/** Resize the canvas: columns are added and removed without any breakpoints. */
export const Responsive: Story = {
  args: { minItemWidth: '12rem', gap: 4 },
  render: (args) => <Grid {...args}>{cells(7)}</Grid>,
};
