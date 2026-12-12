import { PlayIcon } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    <PlayIcon size={16} />
    <PlayIcon />
    <PlayIcon size={48} />
    <span style={{ color: 'var(--color-brand)' }}><PlayIcon size={48} /></span>
  </div>
);
