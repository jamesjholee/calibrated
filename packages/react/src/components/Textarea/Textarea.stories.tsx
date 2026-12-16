import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../Field';
import { Textarea } from '.';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { placeholder: 'Tell me about the project', 'aria-label': 'Message' },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Inside a Field, the label, description and error are wired up for you. */
export const InAField: Story = {
  render: (args) => (
    <Field.Root
      validationMode="onBlur"
      validate={(value) =>
        String(value).length > 0 && String(value).length < 10
          ? 'Write at least 10 characters.'
          : null
      }
    >
      <Field.Label>Message</Field.Label>
      <Textarea {...args} aria-label={undefined} />
      <Field.Description>A sentence or two is plenty.</Field.Description>
      <Field.Error />
    </Field.Root>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Messages are closed for now.' },
};
