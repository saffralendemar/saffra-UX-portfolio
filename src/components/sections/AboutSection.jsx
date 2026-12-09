import { StatCard } from '../case-study';
import { about } from '../../content/site';
import shared from './shared.module.css';
import styles from './AboutSection.module.css';

/**
 * section/about (Figma 217:3435) — lead, story, stats and tools.
 * Used on the home page and as the body of /about; `headingLevel` lets the About page
 * promote the title to its <h1> (the tool groups follow one level below).
 */
export default function AboutSection({ id, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  const SubHeading = `h${headingLevel + 1}`;
  const titleId = `${id || 'about'}-title`;
  return (
    <section id={id} className={`${shared.panel} ${shared.card} ${styles.section}`} aria-labelledby={titleId}>
      <div className={styles.intro}>
        <Heading id={titleId} className={shared.title}>
          {about.title}
        </Heading>

        {/* about/content */}
        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.lead}>{about.lead}</p>
            <p className={shared.body}>
              As a designer I’m interested in the intersection of functionality, inclusion and aesthetics. I really enjoy
              creating interfaces that look good while feeling clear and intuitive. However, if I must choose, I design
              more for “of course” rather than “wow”. I&apos;m just as interested in what&apos;s underneath: the logic
              and systems. A growing interest in frontend also means I now build some of my own designs. I use AI where
              it makes the work better (like coding this portfolio!), not just faster. And I know when to leave it out.
              The tricky part today is figuring out if we <em>should</em> build something, not if we can. And
              that&apos;s where I&apos;m at my best.
            </p>
          </div>

          <ul className={`${shared.list} ${styles.stats}`} aria-label="Experience in years">
            {about.stats.map((stat) => (
              <StatCard key={stat.label} as="li" value={stat.value} label={stat.label} />
            ))}
          </ul>
        </div>
      </div>

      {/* about/tools */}
      <div className={styles.tools}>
        {about.tools.map((group) => (
          <div key={group.title} className={styles.toolGroup}>
            <SubHeading className={styles.eyebrow}>{group.title}</SubHeading>
            <ul className={`${shared.list} ${styles.toolList}`}>
              {group.items.map((tool) => (
                <li key={tool.name} className={styles.tool}>
                  <img src={`/images/home/logo-${tool.logo}.webp`} alt="" width="32" height="32" loading="lazy" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
