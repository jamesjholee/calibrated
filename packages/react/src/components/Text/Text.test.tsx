import { render, screen } from '@testing-library/react';
import { Text } from '.';

describe('Text', () => {
  it('renders a paragraph with default size and tone', () => {
    render(<Text>Hello</Text>);
    const text = screen.getByText('Hello');
    expect(text.tagName).toBe('P');
    expect(text).toHaveClass('root', 'md', 'default');
  });

  it('renders another element and applies variants', () => {
    render(
      <Text as="span" size="sm" tone="muted" weight="medium" mono truncate>
        Dec 2026
      </Text>,
    );
    const text = screen.getByText('Dec 2026');
    expect(text.tagName).toBe('SPAN');
    expect(text).toHaveClass('sm', 'muted', 'medium', 'mono', 'truncate');
  });
});
