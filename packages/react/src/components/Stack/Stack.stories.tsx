import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Stack } from '.';

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  argTypes: {
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end', 'stretch'] },
    justify: { control: 'inline-radio', options: ['start', 'center', 'end', 'between'] },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({ children }: { children: string }) => (
  <div
    style={{
      padding: '12px 16px',
      borderRadius: 6,
      background: 'var(--ds-color-bg-subtle)',
      fontSize: 14,
    }}
  >
    {children}
  </div>
);

export const Vertical: Story = {
  args: { gap: 3 },
  render: (args) => (
    <Stack {...args} style={{ width: 240 }}>
      <Box>One</Box>
      <Box>Two</Box>
      <Box>Three</Box>
    </Stack>
  ),
};

export const Row: Story = {
  args: { direction: 'row', gap: 2, align: 'center' },
  render: (args) => (
    <Stack {...args}>
      <Button>Save</Button>
      <Button variant="secondary">Cancel</Button>
    </Stack>
  ),
};

/** Rows that wrap are the usual layout for tag lists. */
export const WrappingList: Story = {
  args: { as: 'ul', direction: 'row', gap: 2, wrap: true },
  render: (args) => (
    <Stack {...args} style={{ width: 260 }} aria-label="Works with">
      {['React', 'TypeScript', 'Next.js', 'Vue', 'Node.js', 'GraphQL', 'PostgreSQL'].map(
        (item) => (
          <li key={item}>
            <Badge variant="outline">{item}</Badge>
          </li>
        ),
      )}
    </Stack>
  ),
};
