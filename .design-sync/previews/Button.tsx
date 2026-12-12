import { Button, ExternalLinkIcon, ArrowDownIcon, MemoryRouter } from 'saffra-ux-portfolio';

const row = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' } as const;

export const Solid = () => (
  <div style={row}>
    <Button type="button">Case study</Button>
    <Button type="button" color="var(--color-brand)">Get in touch</Button>
    <Button type="button" size="sm" icon={<ExternalLinkIcon size={16} />}>Open prototype</Button>
  </div>
);

export const Secondary = () => (
  <div style={row}>
    <Button type="button" variant="secondary" color="#b0b6f7">View solution</Button>
    <Button type="button" variant="secondary" color="var(--color-cookiemonster-accent)" size="sm">Read more</Button>
  </div>
);

export const TextLink = () => (
  <MemoryRouter>
    <div style={row}>
      <Button to="/about" variant="link">About me</Button>
      <Button href="#process" variant="link" size="sm" icon={<ArrowDownIcon size={14} />}>Jump to process</Button>
    </div>
  </MemoryRouter>
);

export const SoftOnColour = () => (
  <div style={{ ...row, padding: 24, borderRadius: 24, background: 'var(--gradient-home-hero)' }}>
    <Button type="button" variant="soft">See projects</Button>
    <Button type="button" variant="soft" size="sm">Contact</Button>
  </div>
);
