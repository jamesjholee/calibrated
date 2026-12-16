import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  Container,
  Field,
  Grid,
  Heading,
  Input,
  Link,
  Separator,
  SkipLink,
  Stack,
  Text,
  Textarea,
} from '../../../packages/react/src';

/**
 * A portfolio page assembled only from Calibrated components, to show how the
 * primitives compose. Nothing here is styled by hand beyond a few inline gaps.
 */
const meta = {
  title: 'Examples/Portfolio page',
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const projects = [
  {
    id: 'CAT-003',
    kind: 'Full stack',
    title: 'Trip splitter',
    blurb: 'Split shared travel costs without a spreadsheet.',
    stack: ['Next.js', 'TypeScript'],
  },
  {
    id: 'CAT-002',
    kind: 'Frontend',
    title: 'Card catalog',
    blurb: 'Browse and filter a trading card collection.',
    stack: ['Next.js', 'CSS'],
  },
  {
    id: 'CAT-001',
    kind: 'Backend',
    title: 'Prediction model',
    blurb: 'Weekly game predictions from public data.',
    stack: ['Python'],
  },
];

export const Page: Story = {
  render: () => (
    <div style={{ position: 'relative' }}>
      <SkipLink />
      <Container as="header" size="lg" style={{ paddingBlock: 20 }}>
        <Stack direction="row" align="center" justify="between">
          <Text as="span" weight="semibold">
            Alex Rivera
          </Text>
          <Stack as="nav" direction="row" gap={5} aria-label="Primary">
            <Link href="#catalog" variant="plain">
              Catalog
            </Link>
            <Link href="#contact" variant="plain">
              Contact
            </Link>
            <Link href="https://github.com" variant="plain" external>
              GitHub
            </Link>
          </Stack>
        </Stack>
      </Container>
      <Separator />

      <Container as="main" id="main" size="lg" style={{ paddingBlock: 48 }}>
        <Stack gap={12}>
          <Stack gap={4} style={{ maxWidth: 560 }}>
            <Heading level={1}>Frontend engineer building careful interfaces.</Heading>
            <Text size="lg" tone="muted">
              I build React applications and the component systems behind them.
            </Text>
            <Stack direction="row" gap={2}>
              <ButtonLink href="#catalog">Browse the catalog</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </Stack>
          </Stack>

          <Stack as="section" gap={5} id="catalog">
            <Heading level={2}>Catalog</Heading>
            <Grid as="ul" minItemWidth="16rem" gap={5}>
              {projects.map((project) => (
                <Card.Root as="li" key={project.id} variant="elevated">
                  <Card.Media>
                    <div
                      aria-hidden="true"
                      style={{
                        width: '100%',
                        height: '100%',
                        background:
                          'linear-gradient(135deg, var(--ds-color-accent-bg-subtle), var(--ds-color-bg-subtle))',
                      }}
                    />
                  </Card.Media>
                  <Card.Header>
                    <Stack direction="row" gap={2} align="center">
                      <Text as="span" size="xs" mono tone="muted">
                        {project.id}
                      </Text>
                      <Badge variant="accent" size="sm">
                        {project.kind}
                      </Badge>
                    </Stack>
                    <Card.Title>
                      <Link href={`#${project.id}`} variant="plain" stretched>
                        {project.title}
                      </Link>
                    </Card.Title>
                    <Card.Description>{project.blurb}</Card.Description>
                  </Card.Header>
                  <Card.Footer>
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </Card.Footer>
                </Card.Root>
              ))}
            </Grid>
          </Stack>

          <Stack as="section" gap={5} id="contact" style={{ maxWidth: 480 }}>
            <Heading level={2}>Contact</Heading>
            <form onSubmit={(event) => event.preventDefault()}>
              <Stack gap={5}>
                <Field.Root name="name">
                  <Field.Label>Name</Field.Label>
                  <Input autoComplete="name" required />
                </Field.Root>
                <Field.Root name="email" validationMode="onBlur">
                  <Field.Label>Email</Field.Label>
                  <Input type="email" autoComplete="email" required />
                  <Field.Error match="typeMismatch">
                    That does not look like an email.
                  </Field.Error>
                </Field.Root>
                <Field.Root name="message">
                  <Field.Label>Message</Field.Label>
                  <Textarea required />
                </Field.Root>
                <Button type="submit" style={{ alignSelf: 'flex-start' }}>
                  Send message
                </Button>
              </Stack>
            </form>
          </Stack>
        </Stack>
      </Container>
    </div>
  ),
};
