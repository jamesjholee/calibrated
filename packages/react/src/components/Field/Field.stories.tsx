import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '.';
import { Input } from '../Input';
import { Button } from '../Button';

const meta = {
  title: 'Components/Field',
  component: Field.Root,
  subcomponents: {
    'Field.Label': Field.Label,
    'Field.Description': Field.Description,
    'Field.Error': Field.Error,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Project name</Field.Label>
      <Input placeholder="Acme redesign" />
    </Field.Root>
  ),
};

export const WithDescription: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Email</Field.Label>
      <Input type="email" placeholder="you@example.com" />
      <Field.Description>We only use this for receipts.</Field.Description>
    </Field.Root>
  ),
};

/** Type something that is not an email, then tab away. */
export const ValidateOnBlur: Story = {
  args: { validationMode: 'onBlur' },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Email</Field.Label>
      <Input type="email" required placeholder="you@example.com" />
      <Field.Error match="valueMissing">Enter your email address.</Field.Error>
      <Field.Error match="typeMismatch">That does not look like an email.</Field.Error>
    </Field.Root>
  ),
};

/** Custom rules run through `validate`. Return a message to fail, or null to pass. */
export const CustomValidation: Story = {
  args: {
    validationMode: 'onChange',
    validate: (value) =>
      String(value).length > 0 && String(value).length < 3
        ? 'Use at least 3 characters.'
        : null,
  },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Username</Field.Label>
      <Input placeholder="james" />
      <Field.Description>Letters and numbers only.</Field.Description>
      <Field.Error />
    </Field.Root>
  ),
};

/** `invalid` plus `match` shows an error that comes from outside, such as an API response. */
export const ServerError: Story = {
  args: { invalid: true },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Username</Field.Label>
      <Input defaultValue="james" />
      <Field.Error match>That username is taken.</Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Workspace</Field.Label>
      <Input defaultValue="calibrated" />
      <Field.Description>Contact an admin to rename the workspace.</Field.Description>
    </Field.Root>
  ),
};

/** Fields, inputs and buttons composed into a form. */
export const InAForm: Story = {
  render: function FormStory() {
    const [submitted, setSubmitted] = React.useState<string | null>(null);
    return (
      <form
        style={{ display: 'grid', gap: 20 }}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSubmitted(String(data.get('email')));
        }}
      >
        <Field.Root name="name">
          <Field.Label>Full name</Field.Label>
          <Input required autoComplete="name" />
          <Field.Error match="valueMissing">Enter your name.</Field.Error>
        </Field.Root>
        <Field.Root name="email" validationMode="onBlur">
          <Field.Label>Email</Field.Label>
          <Input type="email" required autoComplete="email" />
          <Field.Description>We only use this for receipts.</Field.Description>
          <Field.Error match="valueMissing">Enter your email address.</Field.Error>
          <Field.Error match="typeMismatch">
            That does not look like an email.
          </Field.Error>
        </Field.Root>
        <Button type="submit" fullWidth>
          Create account
        </Button>
        <p role="status" style={{ margin: 0, minHeight: 20, fontSize: 14 }}>
          {submitted && `Submitted ${submitted}`}
        </p>
      </form>
    );
  },
};
