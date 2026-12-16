import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '.';

const meta = {
  title: 'Components/Heading',
  component: Heading,
  args: { level: 2, children: 'Things I have built' },
  argTypes: {
    level: { control: 'inline-radio', options: [1, 2, 3, 4, 5, 6] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Levels: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {([1, 2, 3, 4, 5, 6] as const).map((level) => (
        <Heading key={level} level={level}>
          Heading level {level}
        </Heading>
      ))}
    </div>
  ),
};

/** An `h3` in the outline that needs to look like a page title. */
export const SizeIndependentOfLevel: Story = {
  args: { level: 3, size: '2xl', children: 'Semantically h3, visually 2xl' },
};
