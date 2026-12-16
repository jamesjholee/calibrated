import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getA11yViolations } from '../../test/axe';
import { Input } from '.';

describe('Input', () => {
  it('forwards its ref and native props', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="Search" placeholder="Search" name="q" />);
    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Search' }));
    expect(ref.current).toHaveAttribute('name', 'q');
  });

  it('applies the size class and keeps a custom className', () => {
    render(<Input aria-label="Search" size="lg" className="custom" />);
    expect(screen.getByRole('textbox')).toHaveClass('root', 'lg', 'custom');
  });

  it('reports typed values through onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Input aria-label="Search" onValueChange={onValueChange} />);

    await user.type(screen.getByRole('textbox'), 'ab');
    expect(onValueChange).toHaveBeenLastCalledWith('ab', expect.anything());
  });

  it('does not accept input when disabled', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Search" disabled />);
    await user.type(screen.getByRole('textbox'), 'ab');
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('has no accessibility violations when labelled', async () => {
    const { container } = render(<Input aria-label="Search" />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
