import { Chevron } from 'saffra-ux-portfolio';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', color: 'var(--color-ink-icon)' }}>
    {[16, 24, 48].map((size) => (
      <span key={size} style={{ display: 'grid', width: size, height: size }}>
        <Chevron />
      </span>
    ))}
  </div>
);
