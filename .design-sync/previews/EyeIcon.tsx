import { EyeIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <EyeIcon size={16} />
    <EyeIcon />
    <EyeIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><EyeIcon size={48} /></span>
  </div>
);
