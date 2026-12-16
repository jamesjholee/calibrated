import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from '.';

const meta = {
  title: 'Components/Separator',
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div style={{ width: 320, display: 'grid', gap: 12, fontSize: 14 }}>
      <span>Catalog</span>
      <Separator {...args} />
      <span>B-sides</span>
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
      <span>Docs</span>
      <Separator {...args} />
      <span>GitHub</span>
      <Separator {...args} />
      <span>npm</span>
    </div>
  ),
};
