import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { VisuallyHidden } from '.';

const meta = {
  title: 'Components/VisuallyHidden',
  component: VisuallyHidden,
} satisfies Meta<typeof VisuallyHidden>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The button shows only an icon, but screen readers announce "Close". */
export const IconOnlyButton: Story = {
  render: () => (
    <Button variant="ghost" size="sm">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
      <VisuallyHidden>Close</VisuallyHidden>
    </Button>
  ),
};
