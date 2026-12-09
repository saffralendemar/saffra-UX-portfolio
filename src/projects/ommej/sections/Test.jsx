import { Callout } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Test.module.css';

const PARTICIPANTS = ['P1', 'P2', 'P3'];

/** Issues from the school test, with the participants (P1–P3) who ran into each one. */
const ISSUES = [
  ['Starting with a question they couldn’t answer yet confused them', ['P1', 'P2']],
  ['Preferred the video to the text, but its copy confused them', ['P1', 'P3']],
  ['“Hur har du det, på riktigt?” felt heavy and taboo', ['P1', 'P2']],
  ['The GDPR text wasn’t child-friendly', ['P1', 'P2', 'P3']],
];

/** section/test — test setup, takeaway and the rainbow sheet. */
export default function Test() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.card}`} aria-labelledby="ommej-test">
      <div className={shared.textRow}>
        <div>
          <h3 id="ommej-test" className={shared.title}>
            Testing
          </h3>
          <p className={shared.body}>
            Privacy rules and sensitive life situations ruled out testing with children in social services. Instead, I
            tested internally and with three children at a school, a quick but imperfect proxy.
          </p>
        </div>
        <Callout eyebrow="Takeaway" compact>
          Most issues were about the text rather than the flow.
        </Callout>
      </div>

      {/* card/rainbow-sheet */}
      <div className={styles.sheet}>
          <table className={styles.table}>
            <caption id="ommej-rainbow-sheet" className={styles.caption}>
              Rainbow sheet
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.issueHead}>
                  Issue
                </th>
                {PARTICIPANTS.map((p) => (
                  <th key={p} scope="col" className={styles.participant}>
                    <abbr title={`Participant ${p.slice(1)}`}>{p}</abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ISSUES.map(([issue, hits]) => (
                <tr key={issue}>
                  <th scope="row" className={styles.issue}>
                    {issue}
                  </th>
                  {PARTICIPANTS.map((p) => (
                    <td key={p} className={styles.cell}>
                      {hits.includes(p) ? (
                        <>
                          <span className={styles.hit} aria-hidden="true" />
                          <span className="visually-hidden">Yes</span>
                        </>
                      ) : (
                        <span className="visually-hidden">No</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </section>
  );
}
