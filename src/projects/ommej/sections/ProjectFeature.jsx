import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './ProjectFeature.module.css';

/** card/project-feature — the project's title card with the admin + app mockups. */
export default function ProjectFeature() {
  return (
    <div className={`${shared.panel} ${styles.card}`}>
      <div className={styles.summary}>
        <h2 className={styles.title}>A shorter way in</h2>
        <p className={styles.lead}>
          Making it easier for social workers to invite children, and for children to sign-up and accept.
        </p>
      </div>
      <img
        className={styles.mockups}
        src="/images/ommej/hero-mockups.webp"
        width="1875"
        height="1407"
        alt="The Ommej admin system open on a child's case with invitation options, next to a phone showing the app's welcome screen."
        fetchPriority="high"
      />
    </div>
  );
}
