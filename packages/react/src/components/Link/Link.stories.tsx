import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '.';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { href: '#', children: 'Read the docs' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['accent', 'inherit', 'plain'] },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12, fontSize: 16 }}>
      <Link {...args} variant="accent">
        Accent: the default for links in body text
      </Link>
      <span style={{ color: 'var(--ds-color-fg-muted)' }}>
        Muted text with an{' '}
        <Link {...args} variant="inherit">
          inherit link
        </Link>{' '}
        inside.
      </span>
      <Link {...args} variant="plain">
        Plain: for navigation
      </Link>
    </div>
  ),
};

/** Adds the icon, the new-tab behavior and a screen reader hint in one prop. */
export const External: Story = {
  args: { external: true, href: 'https://base-ui.com', children: 'Base UI' },
};
