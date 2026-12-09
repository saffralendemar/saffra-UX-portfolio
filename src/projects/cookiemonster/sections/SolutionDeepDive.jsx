import Button from '../../../components/ui/Button';
import { Tag } from '../../../components/ui/Tag';
import { Eyebrow } from '../../../components/case-study';
import Artwork from '../../../components/media/Artwork';
import shared from '../../../components/case-study/CaseLayout.module.css';
import { useSectionNavigation } from '../../../hooks/useSectionNavigation';
import { anchors } from '../../../content/site';
import Mockups from '../artwork/Mockups';
import styles from './sections.module.css';

/** section/solution — summary of the final plugin, then the iterated UI for three screens. */
export default function SolutionDeepDive() {
  const goToSection = useSectionNavigation();
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.groupCard}`} aria-labelledby="cm-solution">
      <div className={styles.group}>
        <h2 id="cm-solution" className={shared.title}>
          Solution
        </h2>
        {/*
          TODO(Saffra): draft summary, pieced together from the Task and Requirements copy.
          Replace with your own words, then remove the Draft tag.
        */}
        <div className={`${styles.draft} ${styles.text}`}>
          <ul className={shared.tagList} aria-label="Status">
            <Tag tone="neutral">Draft</Tag>
          </ul>
          <p className={shared.body}>
            CookieMonster is a browser plugin that reveals and manages cookies on websites, to raise awareness about
            users&apos; online tracking while keeping browsing smooth. It automates cookie management, has a clear-all
            option, a customised onboarding, a visualised protection status, the number of cookies and a whitelist for
            exceptions.
          </p>
        </div>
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
          size="sm"
          color="var(--black-gradient)"
          hoverColor="var(--color-ink)"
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
