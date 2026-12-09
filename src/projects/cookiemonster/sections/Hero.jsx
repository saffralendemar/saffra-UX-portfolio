import Artwork from '../../../components/media/Artwork';
import shared from '../../../components/case-study/CaseLayout.module.css';
import HeroMacbook from '../artwork/HeroMacbook';
import styles from './sections.module.css';

/** section/hero — the project title card (like Ommej's card/project-feature). */
export default function Hero() {
  return (
    <header className={`${shared.panel} ${styles.feature}`}>
      <div className={styles.featureArt}>
        <Artwork
          width={627}
          align="center"
          label="CookieMonster's welcome dialog shown on a laptop over a shopping website"
        >
          <HeroMacbook />
        </Artwork>
      </div>
      <div className={styles.summary}>
        <h1 className={styles.featureTitle}>CookieMonster</h1>
        <p className={styles.lead}>Say goodbye to cookie pop-ups and take back your privacy.</p>
      </div>
    </header>
  );
}
