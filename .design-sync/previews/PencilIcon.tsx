import { PencilIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <PencilIcon size={16} />
    <PencilIcon />
    <PencilIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><PencilIcon size={48} /></span>
  </div>
);
