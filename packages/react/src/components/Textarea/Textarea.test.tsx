import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Field } from '../Field';
import { Textarea } from '.';

describe('Textarea', () => {
  it('renders a textarea and forwards its ref and native props', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="Message" name="message" rows={6} />);
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(ref.current).toBe(textarea);
    expect(textarea).toHaveAttribute('rows', '6');
    expect(textarea).toHaveAttribute('name', 'message');
  });

  it('reports typed values through onChange and onValueChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Textarea aria-label="Message" onChange={onChange} onValueChange={onValueChange} />,
    );

    await user.type(screen.getByRole('textbox'), 'hi');
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith('hi');
  });

  it('is labelled, described and validated by Field', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root
        validationMode="onBlur"
        validate={(value) =>
          String(value).length < 10 ? 'Write at least 10 characters.' : null
        }
      >
        <Field.Label>Message</Field.Label>
        <Textarea />
        <Field.Description>Tell me about the project.</Field.Description>
        <Field.Error />
      </Field.Root>,
    );
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(textarea).toHaveAccessibleDescription('Tell me about the project.');

    await user.type(textarea, 'short');
    await user.tab();
    expect(await screen.findByText('Write at least 10 characters.')).toBeInTheDocument();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no accessibility violations when labelled', async () => {
    const { container } = render(<Textarea aria-label="Message" />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
