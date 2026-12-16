import { render, screen } from '@testing-library/react';
import { getA11yViolations } from '../../test/axe';
import { Link } from '../Link';
import { Card } from '.';

function ProjectCard() {
  return (
    <Card.Root as="article" variant="elevated">
      <Card.Media>
        <img src="/shot.png" alt="" />
      </Card.Media>
      <Card.Header>
        <Card.Title level={2}>
          <Link href="/projects/split-trip" variant="plain" stretched>
            Split Trip
          </Link>
        </Card.Title>
        <Card.Description>Split shared travel costs.</Card.Description>
      </Card.Header>
      <Card.Body>Built with Next.js.</Card.Body>
      <Card.Footer>Footer</Card.Footer>
    </Card.Root>
  );
}

describe('Card', () => {
  it('renders the chosen element and variant', () => {
    render(<ProjectCard />);
    const card = screen.getByRole('article');
    expect(card).toHaveClass('root', 'elevated');
  });

  it('renders the title at the requested heading level', () => {
    render(<ProjectCard />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Split Trip' }),
    ).toBeInTheDocument();
  });

  it('exposes one link named by the title when the link is stretched', () => {
    render(<ProjectCard />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Split Trip');
    expect(links[0]).toHaveAttribute('data-stretched');
  });

  it('sets the media aspect ratio from the ratio prop', () => {
    render(<Card.Media ratio="1" data-testid="media" />);
    expect(screen.getByTestId('media').style.getPropertyValue('--_ratio')).toBe('1');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProjectCard />);
    expect(await getA11yViolations(container)).toEqual([]);
  });
});
