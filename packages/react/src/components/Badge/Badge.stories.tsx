import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '.';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Frontend' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'accent', 'success', 'warning', 'danger', 'outline'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } as const;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      <Badge {...args} variant="neutral">
        Neutral
      </Badge>
      <Badge {...args} variant="accent">
        Accent
      </Badge>
      <Badge {...args} variant="success">
        Success
      </Badge>
      <Badge {...args} variant="warning">
        Warning
      </Badge>
      <Badge {...args} variant="danger">
        Danger
      </Badge>
      <Badge {...args} variant="outline">
        Outline
      </Badge>
    </div>
  ),
};

export const SizesAndShapes: Story = {
  render: (args) => (
    <div style={row}>
      <Badge {...args} size="sm">
        Small
      </Badge>
      <Badge {...args} size="md">
        Medium
      </Badge>
      <Badge {...args} size="sm" pill>
        Small pill
      </Badge>
      <Badge {...args} size="md" pill>
        Medium pill
      </Badge>
    </div>
  ),
};

/**
 * `count` shows a bare number. Values of 1,000 and up are shortened and rounded
 * down, `max` caps the display, and the text inside the badge is read out to say
 * what is counted. Screen readers always get the full number.
 */
export const Counts: Story = {
  render: () => (
    <div style={row}>
      {[3, 42, 999, 1280, 12480, 2345678].map((value) => (
        <Badge key={value} count={value} variant="accent">
          items
        </Badge>
      ))}
      <Badge count={250} max={99} variant="danger">
        errors
      </Badge>
      <Badge count={7} size="sm" pill>
        steps
      </Badge>
    </div>
  ),
};

/** A group of badges reads best as a list, so screen readers announce the count. */
export const AsATagList: Story = {
  render: () => (
    <ul
      style={{ ...row, margin: 0, padding: 0, listStyle: 'none' }}
      aria-label="Built with"
    >
      {['Next.js', 'TypeScript', 'Tailwind CSS'].map((tech) => (
        <li key={tech}>
          <Badge variant="outline">{tech}</Badge>
        </li>
      ))}
    </ul>
  ),
};
