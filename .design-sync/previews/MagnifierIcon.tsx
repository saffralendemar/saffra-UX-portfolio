import { MagnifierIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <MagnifierIcon size={16} />
    <MagnifierIcon />
    <MagnifierIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><MagnifierIcon size={48} /></span>
  </div>
);
