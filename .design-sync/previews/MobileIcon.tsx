import { MobileIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <MobileIcon size={16} />
    <MobileIcon />
    <MobileIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><MobileIcon size={48} /></span>
  </div>
);
