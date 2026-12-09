import { BulletList } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './AiConsiderations.module.css';

const WORKED = [
  'Researching competitors and common interaction patterns fast',
  'Critiquing designs with a Claude UX-skills',
  'Building interactive prototypes early',
  'Ideating in several AI tools, then building frames with Claude in Figma',
  'Building a research database and turning it into Miro sticky notes',
];

const DIDNT_WORK = [
  'Synthesizing data with Claude alone, because it needed a lot of manual review',
  'Writing copy for children, because it takes human judgment',
  'Mapping user flows, as Ommej’s logic needs too much human context',
  'Defining edge cases, as they depend on domain knowledge and human error',
];

/** section/ai-considerations — what AI helped with and where it fell short. */
export default function AiConsiderations() {
  return (
    <section className={`${shared.panel} ${styles.card}`} aria-labelledby="ommej-ai">
      <h3 id="ommej-ai" className={`${shared.title} ${styles.highlight}`}>
        AI Considerations
      </h3>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h4 className={styles.label}>What worked</h4>
          <BulletList items={WORKED} gap={16} className={styles.list} />
        </div>
        <div className={styles.column}>
          <h4 className={styles.label}>What didn’t work</h4>
          <BulletList items={DIDNT_WORK} gap={16} className={styles.list} />
        </div>
      </div>
    </section>
  );
}
