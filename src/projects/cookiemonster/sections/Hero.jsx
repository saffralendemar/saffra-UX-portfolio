import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

/** section/hero — the project title card (like Ommej's card/project-feature), with the home card's mockup. */
export default function Hero() {
  return (
    <header className={`${shared.panel} ${styles.feature}`}>
      <div className={styles.featureArt}>
        <img
          className={shared.image}
          src="/images/home/mockup-cookiemonster.webp"
          width="1222"
          height="918"
          alt="The CookieMonster welcome dialog over a shopping website in a browser window"
          fetchPriority="high"
        />
      </div>
      <div className={styles.summary}>
        <h1 className={styles.featureTitle}>CookieMonster</h1>
        <p className={styles.lead}>Say goodbye to cookie pop-ups and take back your privacy.</p>
      </div>
    </header>
  );
}
