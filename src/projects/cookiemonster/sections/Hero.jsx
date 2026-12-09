import Media from '../../../components/media/Media';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

/** section/hero — the project title card (like Ommej's card/project-feature), with the home card's mockup. */
export default function Hero() {
  return (
    <header className={`${shared.panel} ${styles.feature}`}>
      <div className={styles.featureArt}>
        {/* Home card mockup at 1.25× its card size; box is the browser window, bleed its baked-in shadow. */}
        <Media
          src="/images/home/mockup-cookiemonster.webp"
          box={{ width: 466, height: 314 }}
          bleed={[29, 270, 231, 27.5]}
          alt="The CookieMonster welcome dialog over a shopping website in a browser window"
          loading="eager"
        />
      </div>
      <div className={styles.summary}>
        <h1 className={styles.featureTitle}>CookieMonster</h1>
        <p className={styles.lead}>Say goodbye to cookie pop-ups and take back your privacy.</p>
      </div>
    </header>
  );
}
