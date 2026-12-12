import { ChevronLeftIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <ChevronLeftIcon size={16} />
    <ChevronLeftIcon />
    <ChevronLeftIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><ChevronLeftIcon size={48} /></span>
  </div>
);
