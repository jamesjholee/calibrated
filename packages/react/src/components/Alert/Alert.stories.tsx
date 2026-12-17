import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Alert } from '.';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    title: 'Message sent.',
    children: 'Thanks for writing. I will reply by email.',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { variant: 'success' } };

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert variant="neutral" title="Heads up.">
        Replies can take a day or two.
      </Alert>
      <Alert variant="info" title="New in 0.3.">
        Themes can now be scoped to part of a page.
      </Alert>
      <Alert variant="success" title="Message sent.">
        Thanks for writing. I will reply by email.
      </Alert>
      <Alert variant="warning" title="This run is taking longer than usual.">
        Three steps are still waiting on a tool.
      </Alert>
      <Alert variant="danger" title="The message did not send.">
        Your text is still in the form.{' '}
        <a href="mailto:hello@example.com">Email it instead</a>.
      </Alert>
    </div>
  ),
};

/** Render the alert when the event happens, so screen readers announce it. */
export const AnnouncedOnAction: Story = {
  render: function AnnouncedStory() {
    const [sent, setSent] = React.useState(false);
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <Button onClick={() => setSent((value) => !value)}>
          {sent ? 'Reset' : 'Send message'}
        </Button>
        {sent && (
          <Alert
            variant="success"
            title="Message sent."
            style={{ justifySelf: 'stretch' }}
          >
            Thanks for writing.
          </Alert>
        )}
      </div>
    );
  },
};
