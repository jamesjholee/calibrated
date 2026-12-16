import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonLink } from '.';

const PlusIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M8 3v10M3 8h10" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
    {children}
  </div>
);

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Save changes' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    startIcon: { control: false },
    endIcon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** One primary action per view. Secondary and ghost carry everything else. */
export const Variants: Story = {
  render: (args) => (
    <Row>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="danger">
        Danger
      </Button>
    </Row>
  ),
};

/** Sizes share their heights with inputs, so controls line up in a row. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </Row>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Row>
      <Button {...args} disabled variant="primary">
        Primary
      </Button>
      <Button {...args} disabled variant="secondary">
        Secondary
      </Button>
      <Button {...args} disabled variant="ghost">
        Ghost
      </Button>
      <Button {...args} disabled variant="danger">
        Danger
      </Button>
    </Row>
  ),
};

/** A loading button keeps focus and its colors, and ignores clicks until it settles. */
export const Loading: Story = {
  render: function LoadingStory(args) {
    const [loading, setLoading] = React.useState(false);
    return (
      <Row>
        <Button
          {...args}
          loading={loading}
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => setLoading(false), 2000);
          }}
        >
          {loading ? 'Saving' : 'Click to save'}
        </Button>
        <Button {...args} variant="secondary" loading>
          Loading
        </Button>
      </Row>
    );
  },
};

/** Icons are decorative and hidden from screen readers. The label carries the meaning. */
export const WithIcons: Story = {
  render: (args) => (
    <Row>
      <Button {...args} startIcon={<PlusIcon />}>
        New project
      </Button>
      <Button {...args} variant="secondary" endIcon={<ArrowIcon />}>
        Continue
      </Button>
    </Row>
  ),
};

export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
};

/** For navigation, `ButtonLink` renders a real anchor with the same look. */
export const AsLink: Story = {
  render: () => (
    <Row>
      <ButtonLink href="https://base-ui.com" target="_blank" rel="noreferrer">
        Base UI docs
      </ButtonLink>
      <ButtonLink href="#top" variant="ghost" endIcon={<ArrowIcon />}>
        Back to top
      </ButtonLink>
    </Row>
  ),
};
