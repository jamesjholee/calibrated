import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Field } from '../Field';
import { Input } from '../Input';
import { Tabs } from '../Tabs';
import { Text } from '../Text';
import { Dialog, type DialogPlacement, type DialogSize } from '.';

type StoryArgs = { placement: DialogPlacement; size: DialogSize };

const meta = {
  title: 'Components/Dialog',
  component: Dialog.Popup,
  subcomponents: {
    'Dialog.Root': Dialog.Root,
    'Dialog.Trigger': Dialog.Trigger,
    'Dialog.Header': Dialog.Header,
    'Dialog.Title': Dialog.Title,
    'Dialog.Description': Dialog.Description,
    'Dialog.Body': Dialog.Body,
    'Dialog.Footer': Dialog.Footer,
    'Dialog.Close': Dialog.Close,
    'Dialog.CloseButton': Dialog.CloseButton,
  },
  args: { placement: 'center', size: 'md' },
  argTypes: {
    placement: {
      control: 'inline-radio',
      options: ['center', 'right', 'left', 'bottom'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'full'] },
  },
} satisfies Meta<typeof Dialog.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

const code: React.CSSProperties = {
  margin: 0,
  padding: 12,
  borderRadius: 6,
  background: 'var(--ds-color-bg-subtle)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  whiteSpace: 'pre-wrap',
};

function ApiKeyDialog({ placement, size }: Partial<StoryArgs>) {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        API key settings
      </Dialog.Trigger>
      <Dialog.Popup placement={placement} size={size}>
        <Dialog.Header>
          <Dialog.Title>API key</Dialog.Title>
          <Dialog.Description>
            The key is stored in this browser only and is never sent to our servers.
          </Dialog.Description>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body>
          <Field.Root name="apiKey">
            <Field.Label>Key</Field.Label>
            <Input type="password" autoComplete="off" placeholder="sk-..." />
            <Field.Description>
              Starts with sk- and is 51 characters long.
            </Field.Description>
          </Field.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
          <Dialog.Close render={<Button />}>Save key</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

/**
 * Focus moves into the dialog when it opens and stays there. Escape, the close
 * button or a click outside closes it, and focus returns to the trigger.
 */
export const Playground: Story = {
  render: (args) => <ApiKeyDialog placement={args.placement} size={args.size} />,
};

/** `size` sets the width of a centered dialog. */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Dialog.Root key={size}>
          <Dialog.Trigger render={<Button variant="secondary" />}>
            Open {size}
          </Dialog.Trigger>
          <Dialog.Popup size={size}>
            <Dialog.Header>
              <Dialog.Title>Size {size}</Dialog.Title>
              <Dialog.CloseButton />
            </Dialog.Header>
            <Dialog.Body>
              On a narrow screen every size shrinks to fit, with a margin around it.
            </Dialog.Body>
          </Dialog.Popup>
        </Dialog.Root>
      ))}
    </div>
  ),
};

function StepDetail() {
  return (
    <>
      <Dialog.Header>
        <Dialog.Title>get_weather</Dialog.Title>
        <Dialog.Description>
          Tool call · step 4 of 12 · <Badge variant="success">Succeeded</Badge>
        </Dialog.Description>
        <Dialog.CloseButton />
      </Dialog.Header>
      <Dialog.Body>
        <Tabs.Root defaultValue="input">
          <Tabs.List aria-label="Step data" activateOnFocus>
            <Tabs.Tab value="input">Input</Tabs.Tab>
            <Tabs.Tab value="output">Output</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="input">
            <pre style={code}>{'{\n  "city": "Lisbon",\n  "units": "metric"\n}'}</pre>
          </Tabs.Panel>
          <Tabs.Panel value="output">
            <pre style={code}>{'{\n  "temp_c": 19,\n  "sky": "clear"\n}'}</pre>
          </Tabs.Panel>
        </Tabs.Root>
      </Dialog.Body>
    </>
  );
}

/** `placement="right"` turns the dialog into a drawer that slides in from the side. */
export const RightDrawer: Story = {
  args: { placement: 'right', size: 'md' },
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Open step detail
      </Dialog.Trigger>
      <Dialog.Popup {...args}>
        <StepDetail />
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

export const LeftDrawer: Story = {
  args: { placement: 'left', size: 'sm' },
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Open filters
      </Dialog.Trigger>
      <Dialog.Popup {...args}>
        <Dialog.Header>
          <Dialog.Title>Filters</Dialog.Title>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body>Filter controls go here.</Dialog.Body>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/** `placement="bottom"` slides a sheet up. `size` caps its height and the body scrolls. */
export const BottomSheet: Story = {
  args: { placement: 'bottom', size: 'md' },
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>Open sheet</Dialog.Trigger>
      <Dialog.Popup {...args}>
        <StepDetail />
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/**
 * `size="full"` fills the screen. With `placement="bottom"` it slides up, which
 * suits a detail view on a phone.
 */
export const FullScreenSheet: Story = {
  args: { placement: 'bottom', size: 'full' },
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Open full screen
      </Dialog.Trigger>
      <Dialog.Popup {...args}>
        <StepDetail />
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/** Only the body scrolls, so the title and the actions stay in view. */
export const ScrollingBody: Story = {
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Open long dialog
      </Dialog.Trigger>
      <Dialog.Popup {...args}>
        <Dialog.Header>
          <Dialog.Title>Raw response</Dialog.Title>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body tabIndex={0} role="region" aria-label="Raw response text">
          {Array.from({ length: 24 }, (_, index) => (
            <Text key={index} size="sm" style={{ marginBottom: 12 }}>
              Line {index + 1}. The model returned a long block of text that does not fit
              in the dialog without scrolling.
            </Text>
          ))}
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Done</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/**
 * A dialog always needs a name. With no visible title, pass `aria-label`. Leaving
 * both out logs an error in development.
 */
export const WithoutVisibleTitle: Story = {
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>
        Open preview
      </Dialog.Trigger>
      <Dialog.Popup {...args} aria-label="Image preview" size="sm">
        <Dialog.Body>
          <div
            style={{
              aspectRatio: '4 / 3',
              borderRadius: 6,
              background:
                'linear-gradient(135deg, var(--ds-color-accent-bg-subtle), var(--ds-color-bg-subtle))',
            }}
          />
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button variant="secondary" />}>Close</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/** `initialFocus` chooses what gets focus on open. Here it is the input, not the close button. */
export const InitialFocus: Story = {
  render: function InitialFocusStory(args) {
    const inputRef = React.useRef<HTMLInputElement>(null);
    return (
      <Dialog.Root>
        <Dialog.Trigger render={<Button variant="secondary" />}>
          Rename run
        </Dialog.Trigger>
        <Dialog.Popup {...args} size="sm" initialFocus={inputRef}>
          <Dialog.Header>
            <Dialog.Title>Rename run</Dialog.Title>
            <Dialog.CloseButton />
          </Dialog.Header>
          <Dialog.Body>
            <Field.Root name="name">
              <Field.Label>Name</Field.Label>
              <Input ref={inputRef} defaultValue="Weather lookup" />
            </Field.Root>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
            <Dialog.Close render={<Button />}>Rename</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Popup>
      </Dialog.Root>
    );
  },
};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open from outside
        </Button>
        <Text size="sm" tone="muted">
          Dialog is {open ? 'open' : 'closed'}
        </Text>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Popup {...args} size="sm">
            <Dialog.Header>
              <Dialog.Title>Controlled dialog</Dialog.Title>
              <Dialog.CloseButton />
            </Dialog.Header>
            <Dialog.Body>The parent component owns the open state.</Dialog.Body>
          </Dialog.Popup>
        </Dialog.Root>
      </div>
    );
  },
};
