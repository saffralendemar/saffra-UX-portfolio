import { CopyIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <CopyIcon size={16} />
    <CopyIcon />
    <CopyIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><CopyIcon size={48} /></span>
  </div>
);
