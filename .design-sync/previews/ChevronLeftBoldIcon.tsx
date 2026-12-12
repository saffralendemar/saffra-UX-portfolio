import { ChevronLeftBoldIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <ChevronLeftBoldIcon size={16} />
    <ChevronLeftBoldIcon />
    <ChevronLeftBoldIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><ChevronLeftBoldIcon size={48} /></span>
  </div>
);
