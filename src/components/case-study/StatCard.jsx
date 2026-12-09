import styles from './StatCard.module.css';

/**
 * StatCard — Figma "StatStrip" holding one "Stat": a large figure with a short description.
 * Rendered as a <div> pair; pass `as="li"` when cards are grouped in a list.
 */
export default function StatCard({ value, label, as: Tag = 'div', className }) {
  return (
    <Tag className={[styles.card, className].filter(Boolean).join(' ')}>
      <p className={styles.value}>{value}</p>
      <p className={styles.label}>{label}</p>
    </Tag>
  );
}
