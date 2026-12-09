import styles from './Tag.module.css';

/**
 * Tag — small project metadata label.
 *
 * size "sm": 11px label used on project cards. Colour is data-driven via `tone`
 *            ({ background, color, blend }) so each project can keep its own card styling.
 * size "md": 18px neutral label used in case-study metadata.
 *
 * tone can also be one of the Figma Tag tones, given as a string:
 * "brand" | "neutral" | "accent-soft" | "status" | "phase". These use the Figma Tag
 * styling (Work Sans Medium 14, 8/12 padding) whatever the size.
 */
const NAMED_TONES = ['brand', 'neutral', 'accent-soft', 'status', 'phase'];

export function Tag({ children, size = 'md', tone }) {
  const named = typeof tone === 'string' && NAMED_TONES.includes(tone) ? tone : null;
  const style = tone && !named && {
    '--tag-bg': tone.background,
    '--tag-ink': tone.color,
    '--tag-blend': tone.blend || 'normal',
  };
  const classes = named
    ? [styles.tag, styles.named, styles[`tone-${named}`]]
    : [styles.tag, styles[size]];
  return (
    <li className={classes.join(' ')} style={style || undefined}>
      <span aria-hidden="true" className={styles.fill} />
      {named === 'status' && <span aria-hidden="true" className={styles.dot} />}
      <span className={styles.label}>{children}</span>
    </li>
  );
}

export default function TagList({ tags, size = 'md', tone, className, label = 'Tags' }) {
  if (!tags?.length) return null;
  return (
    <ul className={[styles.list, styles[`list-${size}`], className].filter(Boolean).join(' ')} aria-label={label}>
      {tags.map((tag) => (
        <Tag key={tag} size={size} tone={tone}>
          {tag}
        </Tag>
      ))}
    </ul>
  );
}
