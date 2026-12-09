import Button from '../ui/Button';
import { ArrowDownIcon } from '../ui/icons';
import { homeHero, anchors } from '../../content/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';
import shared from './shared.module.css';
import styles from './HomeHero.module.css';

/** section/hero — headline, intro, "View projects" and the portrait (Figma 217:2915). */
export default function HomeHero() {
  const goToSection = useSectionNavigation();
  const { portrait, headline } = homeHero;
  return (
    <section id="home-hero" className={`${shared.panel} ${styles.hero}`} aria-labelledby="home-hero-title">
      <div className={styles.text}>
        <h1 id="home-hero-title" className={styles.title}>
          <span className={styles.titleLead}>{headline.lead}</span> {headline.rest}
        </h1>
        <p className={shared.body}>{homeHero.body}</p>
        <div className={styles.actions}>
          <Button
            href={`#${anchors.projects}`}
            color="var(--black-gradient)"
            hoverColor="var(--color-ink)"
            icon={<ArrowDownIcon size={24} />}
            onClick={(event) => {
              event.preventDefault();
              goToSection(anchors.projects);
            }}
          >
            {homeHero.cta}
          </Button>
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            {homeHero.status}
          </p>
        </div>
      </div>
      <div className={styles.portrait}>
        <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} fetchPriority="high" />
      </div>
    </section>
  );
}
