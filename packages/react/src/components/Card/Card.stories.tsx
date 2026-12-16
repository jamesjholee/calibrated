import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Link } from '../Link';
import { Card } from '.';

const meta = {
  title: 'Components/Card',
  component: Card.Root,
  subcomponents: {
    'Card.Media': Card.Media,
    'Card.Header': Card.Header,
    'Card.Title': Card.Title,
    'Card.Description': Card.Description,
    'Card.Body': Card.Body,
    'Card.Footer': Card.Footer,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['outline', 'elevated'] },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const Placeholder = () => (
  <div
    role="img"
    aria-label="Screenshot placeholder"
    style={{
      width: '100%',
      height: '100%',
      background:
        'linear-gradient(135deg, var(--ds-color-accent-bg-subtle), var(--ds-color-bg-subtle))',
    }}
  />
);

export const Default: Story = {
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.Title>Team plan</Card.Title>
        <Card.Description>Shared workspaces for up to ten people.</Card.Description>
      </Card.Header>
      <Card.Body>Includes version history, comments and priority support.</Card.Body>
      <Card.Footer>
        <Button size="sm">Upgrade</Button>
        <Button size="sm" variant="ghost">
          Compare plans
        </Button>
      </Card.Footer>
    </Card.Root>
  ),
};

export const Elevated: Story = { ...Default, args: { variant: 'elevated' } };

/**
 * The whole card is clickable, but there is only one link and its name is the
 * title. Hover the card or tab to it to see the feedback.
 */
export const LinkedCard: Story = {
  args: { variant: 'elevated' },
  render: (args) => (
    <Card.Root as="article" {...args}>
      <Card.Media>
        <Placeholder />
      </Card.Media>
      <Card.Header>
        <Badge variant="accent" size="sm" style={{ alignSelf: 'flex-start' }}>
          Full stack
        </Badge>
        <Card.Title>
          <Link href="#split-trip" variant="plain" stretched>
            Split Trip
          </Link>
        </Card.Title>
        <Card.Description>
          Split shared travel costs without a spreadsheet.
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Badge variant="outline">Next.js</Badge>
        <Badge variant="outline">TypeScript</Badge>
      </Card.Footer>
    </Card.Root>
  ),
};
