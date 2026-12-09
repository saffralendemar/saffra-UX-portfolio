import { Eyebrow } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

const ITEMS = [
  [
    'Test earlier',
    'I would like to see myself test at an even earlier stage in the future, to ensure I’m on the right path.',
  ],
  [
    'Fixating on details',
    'I often found myself losing time on moving pixels, and had to remember to step back and focus on the bigger picture.',
  ],
  [
    'Summative evaluation',
    'If I had more time I would like to evaluate the final design with users, to confirm the iteration resulted in an improvement.',
  ],
];

/** section/improvements — the project takeaways. */
export default function Improvements() {
  return (
    <section className={`${shared.column} ${styles.improvements}`} aria-labelledby="cm-improvements">
      <h2 id="cm-improvements" className={shared.title}>
        Improvements
      </h2>
      <div className={styles.improvementsRow}>
        {ITEMS.map(([title, body]) => (
          <div key={title} className={styles.block}>
            <Eyebrow as="h3">{title}</Eyebrow>
            <p className={shared.body}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
