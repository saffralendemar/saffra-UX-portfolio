import { BulletList, Callout, Eyebrow, SubHeading } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

function Group({ title, items }) {
  return (
    <div className={styles.subBlock}>
      <SubHeading>{title}</SubHeading>
      <BulletList gap={0} items={items} />
    </div>
  );
}

/** section/discover — technical understanding and the competitive analysis. */
export default function Discover() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="cm-discover">
      <div className={styles.blocks}>
        <h2 id="cm-discover" className={shared.title}>
          Discover
        </h2>
        <div className={shared.textRow}>
          <div>
            <Eyebrow as="h3">Technical understanding</Eyebrow>
            <p className={shared.body}>
              To design a cookie management system, I first needed to grasp the basics of cookies. Which types should be
              declined/accepted? What cookies are important for the browsing experience?
            </p>
            <Group
              title="Potentially Positive"
              items={[
                'Session Cookies: Ends after closing the browser, and can be important for e.g. remembering a shopping cart.',
                'Persistent Cookies: Could be important for remembering preferences and settings.',
                'First-party Cookies: Are set by the current website visiting and usually better than:',
              ]}
            />
            <Group
              title="Potentially Harmful"
              items={[
                'Third-party Cookies: Are set by e.g. external advertisers and could track users behaviour around the web.',
                'Zombie, Super, and Ever-cookies: Are hard to detect and delete, and often a threat to privacy.',
              ]}
            />
          </div>
          <Callout eyebrow="Key question" compact>
            While pop-ups disrupt the browsing experience, they are crucial for data privacy. Could I design a system
            that respects both aspects?
          </Callout>
        </div>
      </div>

      <div className={`${styles.block} ${styles.text}`}>
        <Eyebrow as="h3">Competitive analysis</Eyebrow>
        <p className={shared.body}>
          I conducted a competitive analysis to familiarize myself with the cookie management tools on the market. Some
          findings inspired me, some findings I wanted to avoid.
        </p>
        <Group
          title="To bring"
          items={['User friendly, not-too-techy labels for the system', 'The UI for Google’s settings']}
        />
        <Group
          title="To avoid"
          items={['Too much techy information', 'Poor hierarchy', 'Taking up too much space of browsing window']}
        />
      </div>
    </section>
  );
}
