import { ArrowDownIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <ArrowDownIcon size={16} />
    <ArrowDownIcon />
    <ArrowDownIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><ArrowDownIcon size={48} /></span>
  </div>
);
