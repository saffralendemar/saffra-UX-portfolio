import Button from '../../../components/ui/Button';
import { Eyebrow } from '../../../components/case-study';
import Artwork from '../../../components/media/Artwork';
import shared from '../../../components/case-study/CaseLayout.module.css';
import { useSectionNavigation } from '../../../hooks/useSectionNavigation';
import { anchors } from '../../../content/site';
import Mockups from '../artwork/Mockups';
import styles from './sections.module.css';

/** section/solution-deep-dive — the iterated UI for three screens. */
export default function SolutionDeepDive() {
  const goToSection = useSectionNavigation();
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.groupCard}`} aria-labelledby="cm-deep-dive">
      <div className={styles.group}>
        <h2 id="cm-deep-dive" className={shared.title}>
          Solution <span className={shared.titleAside}>(a deep dive)</span>
        </h2>
        <div className={`${styles.block} ${styles.text}`}>
          <Eyebrow as="h3">Mockups</Eyebrow>
          <p className={shared.body}>
            The focus of this project was to design a system for cookie management, rather than fully develop the UI. To
            save time, I therefore only designed the UI for 3 screens.
          </p>
        </div>
      </div>

      <Artwork
        width={1274}
        offsetTop={388}
        align="center"
        label="Final mockups: welcome dialog, cookie settings and the Zara.com overview panel"
      >
        <Mockups />
      </Artwork>

      <div className={styles.cta}>
        <p className={shared.body}>Contact me for the full prototype</p>
        <Button
          href={`#${anchors.contact}`}
          variant="secondary"
          size="sm"
          onClick={(e) => {
            e.preventDefault();
            goToSection(anchors.contact);
          }}
        >
          Contact me
        </Button>
      </div>
    </section>
  );
}
