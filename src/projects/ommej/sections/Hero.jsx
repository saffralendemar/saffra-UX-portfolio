import Button from '../../../components/ui/Button';
import { ExternalLinkIcon } from '../../../components/ui/icons';
import { MetaList, StatCard, Eyebrow } from '../../../components/case-study';
import OmmejLogomark from '../artwork/OmmejLogomark';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Hero.module.css';

function Logo() {
  return (
    <span className={styles.logo} aria-hidden="true">
      <OmmejLogomark />
    </span>
  );
}

/** section/hero — company intro, my contribution, role facts and stats. */
export default function Hero() {
  return (
    <header className={`${shared.panel} ${styles.card}`}>
      <div className={styles.titleRow}>
        <Logo />
        <h1 className={styles.title}>Ommej</h1>
      </div>

      <div className={styles.body}>
        <div className={styles.main}>
          <div className={styles.intro}>
            <p className={shared.body}>
              Ommej, a BTG company, helps Swedish municipalities prevent mental health problems among children and young
              people. Children answer adaptive questions about their life and wellbeing in the app, and professionals use
              the admin system to understand their needs and risks and make better decisions.
            </p>
            <Button
              href="https://www.ommej.se"
              className={styles.link}
              variant="link"
              size="sm"
              textColor="var(--color-brand)"
              icon={<ExternalLinkIcon size={20} />}
            >
              View Ommej<span className="visually-hidden"> (opens in a new tab)</span>
            </Button>
          </div>

          <div className={styles.contribution}>
            <Eyebrow as="h2">My contribution</Eyebrow>
            <p className={shared.body}>
              As Ommej’s only designer, I&apos;ve led product design and launched new features in both products. My focus
              has been on less information overload, design for varying digital literacy and accessibility in line with
              WCAG. I joined during the last year of my Bachelor&apos;s in Interaction Design, and in a small size company
              I&apos;ve covered everything from research to UX/UI, design system and print.
            </p>
          </div>
        </div>

        <aside className={styles.facts} aria-label="Project facts">
          <MetaList
            width="100%"
            items={[
              { label: 'Role', value: 'Product Designer' },
              { label: 'Duration', value: '2024 - ongoing' },
            ]}
          />
          <ul className={styles.stats}>
            <StatCard as="li" value="2700" label="user accounts" />
            <StatCard
              as="li"
              value={<>8<span aria-hidden="true"> → </span><span className="visually-hidden"> to </span>13</>}
              label="municipalities use Ommej, an expansion I contributed to"
            />
          </ul>
        </aside>
      </div>
    </header>
  );
}
