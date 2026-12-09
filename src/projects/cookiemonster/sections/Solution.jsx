import Button from '../../../components/ui/Button';
import { ArrowDownIcon } from '../../../components/ui/icons';
import { Tag } from '../../../components/ui/Tag';
import { MetaList } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

/** section/solution — overview of the final plugin and the project facts. */
export default function Solution() {
  return (
    <section className={`${shared.column} ${styles.intro}`} aria-labelledby="cm-solution">
      <div className={styles.introText}>
        <h2 id="cm-solution" className={shared.title}>
          Solution <span className={shared.titleAside}>(overview)</span>
        </h2>
        <div className={styles.introBody}>
          {/*
            TODO(Saffra): draft summary, pieced together from the Task and Requirements copy.
            Replace with your own words, then remove the Draft tag.
          */}
          <div className={styles.draft}>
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
          <Button
            href="#cm-deep-dive"
            variant="link"
            size="sm"
            textColor="var(--color-brand)"
            icon={<ArrowDownIcon size={20} />}
          >
            View full solution
          </Button>
        </div>
      </div>
      <MetaList
        className={styles.meta}
        tags={['UX Design']}
        items={[
          { label: 'Role', value: 'Design, Report writing' },
          { label: 'Type', value: 'Individual University Project' },
          { label: 'Time', value: 'Nov. - Dec. 2024 (6 weeks)' },
        ]}
      />
    </section>
  );
}
