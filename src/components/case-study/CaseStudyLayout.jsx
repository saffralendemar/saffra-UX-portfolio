import styles from './CaseStudyLayout.module.css';

/**
 * Page shell for a case study. `theme.accent` colours phase badges, tabs and process steps;
 * `theme.accentSoft` is its light variant; `theme.gradient` fills the project title card;
 * `theme.accentInk` is used for highlighted text; `theme.background` sets the page colour.
 */
export default function CaseStudyLayout({ theme = {}, children }) {
  return (
    <article
      className={styles.page}
      style={{
        '--case-accent': theme.accent,
        '--case-accent-soft': theme.accentSoft,
        '--case-gradient': theme.gradient,
        '--case-accent-strong': theme.accentStrong,
        '--case-highlight': theme.highlight,
        background: theme.background,
      }}
    >
      {children}
    </article>
  );
}
