import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * Renders the design tokens straight from the CSS variables, so these pages can
 * never drift from tokens.css. Switch the theme in the toolbar to compare.
 */
const meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const label: React.CSSProperties = {
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 'var(--ds-font-size-xs)',
  color: 'var(--ds-color-fg-muted)',
};

const heading: React.CSSProperties = {
  margin: '0 0 12px',
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-semibold)' as React.CSSProperties['fontWeight'],
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={heading}>{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ name }: { name: string }) {
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div
        style={{
          height: 56,
          borderRadius: 'var(--ds-radius-md)',
          border: '1px solid var(--ds-color-border-default)',
          background: `var(--ds-${name})`,
        }}
      />
      <code style={label}>--ds-{name}</code>
    </div>
  );
}

function Swatches({ names }: { names: string[] }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
        gap: 16,
      }}
    >
      {names.map((name) => (
        <Swatch key={name} name={name} />
      ))}
    </div>
  );
}

const steps = (ramp: string, values: number[]) => values.map((v) => `${ramp}-${v}`);

export const Colors: Story = {
  render: () => (
    <>
      <Section title="Semantic: background">
        <Swatches
          names={[
            'color-bg-canvas',
            'color-bg-surface',
            'color-bg-subtle',
            'color-bg-subtle-hover',
            'color-bg-subtle-active',
            'color-bg-disabled',
          ]}
        />
      </Section>
      <Section title="Semantic: foreground and border">
        <Swatches
          names={[
            'color-fg-default',
            'color-fg-muted',
            'color-fg-placeholder',
            'color-fg-disabled',
            'color-border-default',
            'color-border-strong',
            'color-focus-ring',
          ]}
        />
      </Section>
      <Section title="Semantic: accent and danger">
        <Swatches
          names={[
            'color-accent-bg',
            'color-accent-bg-hover',
            'color-accent-bg-active',
            'color-accent-bg-subtle',
            'color-on-accent',
            'color-danger-bg',
            'color-danger-bg-hover',
            'color-danger-bg-active',
            'color-danger-bg-subtle',
            'color-on-danger',
          ]}
        />
      </Section>
      <Section title="Semantic: success and warning">
        <Swatches
          names={[
            'color-success-bg',
            'color-success-bg-hover',
            'color-success-bg-active',
            'color-success-bg-subtle',
            'color-success-fg',
            'color-on-success',
            'color-warning-bg',
            'color-warning-bg-hover',
            'color-warning-bg-active',
            'color-warning-bg-subtle',
            'color-warning-fg',
            'color-on-warning',
          ]}
        />
      </Section>
      <Section title="Primitive: neutral">
        <Swatches
          names={steps(
            'neutral',
            [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
          )}
        />
      </Section>
      <Section title="Primitive: blue">
        <Swatches
          names={steps('blue', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900])}
        />
      </Section>
      <Section title="Primitive: green">
        <Swatches names={steps('green', [50, 100, 200, 300, 700, 800, 900])} />
      </Section>
      <Section title="Primitive: amber">
        <Swatches names={steps('amber', [50, 100, 300, 400, 500, 600, 700, 800, 900])} />
      </Section>
      <Section title="Primitive: red">
        <Swatches names={steps('red', [50, 100, 300, 400, 500, 600, 700, 800, 900])} />
      </Section>
    </>
  ),
};

export const Typography: Story = {
  render: () => (
    <Section title="Type scale">
      <div style={{ display: 'grid', gap: 16 }}>
        {['3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'].map((size) => (
          <div key={size} style={{ display: 'grid', gap: 2 }}>
            <span style={{ fontSize: `var(--ds-font-size-${size})`, lineHeight: 1.25 }}>
              The quick brown fox jumps over the lazy dog
            </span>
            <code style={label}>--ds-font-size-{size}</code>
          </div>
        ))}
      </div>
    </Section>
  ),
};

export const Spacing: Story = {
  render: () => (
    <Section title="Spacing scale (4px base)">
      <div style={{ display: 'grid', gap: 10 }}>
        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((step) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <code style={{ ...label, width: 120 }}>--ds-space-{step}</code>
            <div
              style={{
                width: `var(--ds-space-${step})`,
                height: 16,
                borderRadius: 2,
                background: 'var(--ds-color-accent-bg)',
              }}
            />
          </div>
        ))}
      </div>
    </Section>
  ),
};

export const RadiusAndShadow: Story = {
  render: () => {
    const box: React.CSSProperties = {
      width: 96,
      height: 96,
      background: 'var(--ds-color-bg-surface)',
      border: '1px solid var(--ds-color-border-default)',
    };
    return (
      <>
        <Section title="Radius">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {['sm', 'md', 'lg', 'full'].map((r) => (
              <div key={r} style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
                <div style={{ ...box, borderRadius: `var(--ds-radius-${r})` }} />
                <code style={label}>--ds-radius-{r}</code>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Shadow">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, padding: 8 }}>
            {['xs', 'sm', 'md', 'lg'].map((s) => (
              <div key={s} style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
                <div
                  style={{
                    ...box,
                    border: 'none',
                    borderRadius: 'var(--ds-radius-lg)',
                    boxShadow: `var(--ds-shadow-${s})`,
                  }}
                />
                <code style={label}>--ds-shadow-{s}</code>
              </div>
            ))}
          </div>
        </Section>
      </>
    );
  },
};
