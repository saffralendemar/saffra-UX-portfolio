import { ProcessSteps } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Process.module.css';

const STEPS = [
  { label: 'Discover' },
  { label: 'Define', loopsBack: true },
  { label: 'Develop' },
  { label: 'Test', loopsBack: true },
  { label: 'Measure', pending: true, note: 'Collecting data' },
];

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

      <ProcessSteps steps={STEPS} description="Define looped back to Discover, and Test looped back to Develop." />
    </section>
  );
}
