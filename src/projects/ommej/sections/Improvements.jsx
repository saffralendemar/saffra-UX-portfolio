import { Callout, Eyebrow } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Improvements.module.css';

/** section/improvements — what I'd do differently, and the takeaway. */
export default function Improvements() {
  return (
    <section className={`${shared.column} ${styles.section}`} aria-labelledby="ommej-improvements">
      <h3 id="ommej-improvements" className={shared.title}>
        Improvements
      </h3>
      <div className={styles.row}>
        <div className={styles.item}>
          <Eyebrow as="h4">Design for every background</Eyebrow>
          <p className={shared.body}>
            Ommej’s users come from very different backgrounds, from age 8 to 16. I didn’t test with children from
            disadvantaged areas or teenagers, so there is a real risk the app doesn’t meet their needs.
          </p>
        </div>
        <div className={styles.item}>
          <Eyebrow as="h4">Split the flows</Eyebrow>
          <p className={shared.body}>
            Invited children and children who uses the app on their own need different starts because they use the app
            for different reasons. One shared intro fit neither group perfectly.
          </p>
        </div>
        <Callout eyebrow="Takeaway" compact>
          One flow was a start. Next: design for every child and background.
        </Callout>
      </div>
    </section>
  );
}
