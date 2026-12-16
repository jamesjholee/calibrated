import { render, screen } from '@testing-library/react';
import { Stack } from '.';

describe('Stack', () => {
  it('stacks vertically with the default gap', () => {
    render(<Stack data-testid="stack" />);
    const style = screen.getByTestId('stack').style;
    expect(style.getPropertyValue('--_direction')).toBe('column');
    expect(style.getPropertyValue('--_gap')).toBe('var(--ds-space-4)');
  });

  it('maps layout props to custom properties and keeps caller styles', () => {
    render(
      <Stack
        as="ul"
        direction="row"
        gap={2}
        align="center"
        justify="between"
        wrap
        style={{ color: 'red' }}
      >
        <li>One</li>
      </Stack>,
    );
    const list = screen.getByRole('list');
    expect(list.style.getPropertyValue('--_direction')).toBe('row');
    expect(list.style.getPropertyValue('--_gap')).toBe('var(--ds-space-2)');
    expect(list.style.getPropertyValue('--_align')).toBe('center');
    expect(list.style.getPropertyValue('--_justify')).toBe('space-between');
    expect(list.style.getPropertyValue('--_wrap')).toBe('wrap');
    expect(list.style.color).toBe('red');
  });
});
