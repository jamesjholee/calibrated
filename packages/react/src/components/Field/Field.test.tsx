import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Field } from '.';
import { Input } from '../Input';

function EmailField(props: React.ComponentProps<typeof Field.Root>) {
  return (
    <Field.Root {...props}>
      <Field.Label>Email</Field.Label>
      <Input type="email" required />
      <Field.Description>We only use this for receipts.</Field.Description>
      <Field.Error match="valueMissing">Enter your email address.</Field.Error>
      <Field.Error match="typeMismatch">That does not look like an email.</Field.Error>
    </Field.Root>
  );
}

describe('Field', () => {
  it('names the control from the label', () => {
    render(<EmailField />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });

  it('focuses the control when the label is clicked', async () => {
    const user = userEvent.setup();
    render(<EmailField />);
    await user.click(screen.getByText('Email'));
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('exposes the description as the accessible description', () => {
    render(<EmailField />);
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      'We only use this for receipts.',
    );
  });

  it('shows no error before validation runs', () => {
    render(<EmailField validationMode="onBlur" />);
    expect(screen.queryByText('Enter your email address.')).not.toBeInTheDocument();
  });

  it('shows the matching error and marks the control invalid after blur', async () => {
    const user = userEvent.setup();
    render(<EmailField validationMode="onBlur" />);
    const input = screen.getByRole('textbox');

    await user.type(input, 'not-an-email');
    await user.tab();
    expect(
      await screen.findByText('That does not look like an email.'),
    ).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(/That does not look like an email\./);
    // Only the message for the failing constraint is rendered.
    expect(screen.queryByText('Enter your email address.')).not.toBeInTheDocument();
  });

  it('clears the error once the value is valid', async () => {
    const user = userEvent.setup();
    render(<EmailField validationMode="onBlur" />);
    const input = screen.getByRole('textbox');

    await user.type(input, 'not-an-email');
    await user.tab();
    await screen.findByText('That does not look like an email.');

    await user.clear(input);
    await user.type(input, 'james@example.com');
    await user.tab();
    expect(
      screen.queryByText('That does not look like an email.'),
    ).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-invalid', 'true');
  });

  it('shows an externally supplied error, such as one from the server', () => {
    render(
      <Field.Root invalid>
        <Field.Label>Username</Field.Label>
        <Input defaultValue="james" />
        <Field.Error match>That username is taken.</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Username' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('That username is taken.');
  });

  it('disables the control when the field is disabled', () => {
    render(<EmailField disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('has no accessibility violations, valid or invalid', async () => {
    const { container } = render(
      <>
        <EmailField />
        <Field.Root invalid>
          <Field.Label>Username</Field.Label>
          <Input />
          <Field.Error match>That username is taken.</Field.Error>
        </Field.Root>
      </>,
    );
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
