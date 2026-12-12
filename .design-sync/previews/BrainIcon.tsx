import { BrainIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <BrainIcon size={16} />
    <BrainIcon />
    <BrainIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><BrainIcon size={48} /></span>
  </div>
);
