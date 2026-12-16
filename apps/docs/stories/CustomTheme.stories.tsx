import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Field,
  Input,
  Stack,
  Textarea,
} from '../../../packages/react/src';

/**
 * The same components under a very different brand, using only CSS variables.
 * Nothing is restyled with class names or overrides in JavaScript.
 *
 * The outer wrapper sets a sharp, uppercase, heavy-bordered look. The inner panel
 * re-themes one region for a saturated background, which is how you style a form
 * that sits on a colored section.
 *
 * The brand defines one palette, so the wrapper carries the `light` class to opt
 * out of the page's dark mode.
 */
const meta = {
  title: 'Examples/Custom theme',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const brand = {
  // Semantic tokens: the palette
  '--ds-color-bg-canvas': '#efefea',
  '--ds-color-bg-surface': '#f8f8f5',
  '--ds-color-bg-subtle': '#e2e2db',
  '--ds-color-bg-subtle-hover': '#d6d6cd',
  '--ds-color-fg-default': '#14130f',
  '--ds-color-fg-muted': '#4f4d45',
  '--ds-color-border-default': '#14130f',
  '--ds-color-border-strong': '#14130f',
  '--ds-color-accent-bg': '#14130f',
  '--ds-color-accent-bg-hover': '#1c3fd4',
  '--ds-color-accent-bg-active': '#1632a8',
  '--ds-color-on-accent': '#efefea',
  '--ds-color-focus-ring': '#1c3fd4',
  // Primitive and component tokens: the shape and the type
  '--ds-radius-sm': '0',
  '--ds-radius-md': '0',
  '--ds-button-border-width': '2px',
  '--ds-button-text-transform': 'uppercase',
  '--ds-button-letter-spacing': '0.05em',
  '--ds-button-font-weight': '700',
  '--ds-input-border-width': '2px',
  '--ds-textarea-border-width': '2px',
  background: 'var(--ds-color-bg-canvas)',
  color: 'var(--ds-color-fg-default)',
  padding: 32,
  maxWidth: 720,
} as React.CSSProperties;

const onCobalt = {
  '--ds-color-bg-surface': '#ffffff',
  '--ds-color-fg-default': '#14130f',
  '--ds-color-fg-muted': '#ffffff',
  '--ds-color-fg-placeholder': '#5d5b53',
  '--ds-color-border-strong': '#ffffff',
  '--ds-color-accent-bg': '#f0b012',
  '--ds-color-accent-bg-hover': '#ffffff',
  '--ds-color-accent-bg-active': '#e2e2db',
  '--ds-color-on-accent': '#14130f',
  '--ds-color-danger-fg': '#ffd9d2',
  '--ds-color-focus-ring': '#f0b012',
  background: '#1c3fd4',
  padding: 24,
} as React.CSSProperties;

// Labels sit directly on the colored background, so they take their own color.
const onCobaltLabel = { color: '#ffffff' } as React.CSSProperties;

export const RecordLabel: Story = {
  render: () => (
    // `light` pins this brand to its light palette, even when the page is in dark mode.
    <div className="light" style={brand}>
      <Stack gap={8}>
        <Stack direction="row" gap={3} align="center" wrap>
          <ButtonLink href="#catalog" size="lg">
            Browse the catalog
          </ButtonLink>
          <Button variant="secondary" size="lg">
            Liner notes
          </Button>
          <Badge variant="outline">JHL-004</Badge>
        </Stack>

        <div style={onCobalt}>
          <Stack gap={5}>
            <Field.Root name="email" validationMode="onBlur">
              <Field.Label style={onCobaltLabel}>Email</Field.Label>
              <Input type="email" required size="lg" defaultValue="not-an-email" />
              <Field.Description>
                Tab out of the field to see validation.
              </Field.Description>
              <Field.Error match="typeMismatch">
                That does not look like an email.
              </Field.Error>
            </Field.Root>
            <Field.Root name="message">
              <Field.Label style={onCobaltLabel}>Message</Field.Label>
              <Textarea placeholder="A role, a contract, or something you want built" />
            </Field.Root>
            <Button type="submit" size="lg" style={{ alignSelf: 'flex-start' }}>
              Send message
            </Button>
          </Stack>
        </div>

        <Alert variant="success" title="Message sent.">
          Thanks for writing.
        </Alert>
      </Stack>
    </div>
  ),
};
