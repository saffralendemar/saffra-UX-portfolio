import { CompassIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <CompassIcon size={16} />
    <CompassIcon />
    <CompassIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><CompassIcon size={48} /></span>
  </div>
);
