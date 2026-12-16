import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkipLink } from '.';

const meta = {
  title: 'Components/SkipLink',
  component: SkipLink,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click inside the canvas, then press Tab. The link appears in the top left corner. */
export const Default: Story = {
  render: (args) => (
    <div style={{ position: 'relative', minHeight: 200, padding: 24, fontSize: 14 }}>
      <SkipLink {...args} />
      <nav style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <a href="#one">Catalog</a>
        <a href="#two">About</a>
        <a href="#three">Contact</a>
      </nav>
      <main id="main" tabIndex={-1}>
        Main content starts here.
      </main>
    </div>
  ),
};
