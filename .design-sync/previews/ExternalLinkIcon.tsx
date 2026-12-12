import { ExternalLinkIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <ExternalLinkIcon size={16} />
    <ExternalLinkIcon />
    <ExternalLinkIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><ExternalLinkIcon size={48} /></span>
  </div>
);
