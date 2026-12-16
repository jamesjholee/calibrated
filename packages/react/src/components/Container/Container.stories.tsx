import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from '.';

const meta = {
  title: 'Layout/Container',
  component: Container,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { size: 'md' },
  render: (args) => (
    <div style={{ background: 'var(--ds-color-bg-subtle)', padding: '24px 0' }}>
      <Container {...args}>
        <div
          style={{
            padding: 24,
            borderRadius: 6,
            background: 'var(--ds-color-bg-surface)',
            fontSize: 14,
          }}
        >
          Content is centered and capped at the chosen width, with side padding that grows
          on wider screens.
        </div>
      </Container>
    </div>
  ),
};
