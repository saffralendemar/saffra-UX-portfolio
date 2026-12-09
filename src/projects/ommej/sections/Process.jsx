import shared from './shared.module.css';
import styles from './Process.module.css';

const STEPS = ['Discover', 'Define', 'Develop', 'Test'];
/** Steps that loop back to the one before them (overlay/iterate-loop). */
const LOOPS_BACK = new Set(['Define', 'Test']);

function IterateLoop() {
  return (
    <svg className={styles.loop} viewBox="0 0 235 38" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M227 2V20C227 29.3333 222.333 34 213 34H22C12.6667 34 8 29.3333 8 20V4" />
        <path d="M2.5 9.5L8 3.5L13.5 9.5" />
      </g>
    </svg>
  );
}

/** section/process — the Double Diamond steps, with the two loops back. */
export default function Process() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.card}`} aria-labelledby="ommej-process">
      <div className={shared.header}>
        <h3 id="ommej-process" className={shared.title}>
          Design Process
        </h3>
        <p className={shared.body}>The process wasn’t linear, I followed the Double Diamond process as a guide.</p>
      </div>

      <div className={styles.row}>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step} className={styles.step}>
              {step}
              {LOOPS_BACK.has(step) && <IterateLoop />}
            </li>
          ))}
          <li className={`${styles.step} ${styles.pending}`}>
            Measure
            <span className={styles.stepNote}>Collecting data</span>
          </li>
        </ol>
        <p className="visually-hidden">Define looped back to Discover, and Test looped back to Develop.</p>
      </div>
    </section>
  );
}
