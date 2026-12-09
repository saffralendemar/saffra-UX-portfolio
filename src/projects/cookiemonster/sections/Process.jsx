import { ProcessSteps } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

const STEPS = [
  { label: 'Discovery' },
  { label: 'Empathize' },
  { label: 'Ideate' },
  { label: 'Prototype' },
  { label: 'Test', loopsBack: true },
];

/** section/process — the five steps; Test loops back to Prototype (the iteration). */
export default function Process() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.processCard}`} aria-labelledby="cm-process">
      <div className={shared.header}>
        <h2 id="cm-process" className={shared.title}>
          Design Process
        </h2>
        <p className={shared.body}>
          While the process wasn’t linear, it went roughly as outlined below. In following sections, the different steps
          are described more in detail.
        </p>
      </div>
      <ProcessSteps steps={STEPS} description="Test looped back to Prototype for iteration." />
    </section>
  );
}
