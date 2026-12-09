import styles from './ProcessSteps.module.css';

function IterateLoop() {
  return (
    <svg
      className={styles.loop}
      viewBox="0 0 235 38"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M227 2V20C227 29.3333 222.333 34 213 34H22C12.6667 34 8 29.3333 8 20V4" />
        <path d="M2.5 9.5L8 3.5L13.5 9.5" />
      </g>
    </svg>
  );
}

/**
 * ProcessSteps — the process/steps row of case-accent cards with arrows between them
 * (Figma card/process-step). Stacks vertically below 1180px.
 * steps: [{ label, loopsBack?, pending?, note? }] · `loopsBack` draws the iterate loop to the step before.
 * `foundation` is an optional wide bar under the row that every step feeds into.
 * `description` is read by screen readers in place of the arrows and loops.
 * `stepWidth` narrows the cards when there are more than five.
 */
export default function ProcessSteps({ steps, foundation, description, stepWidth }) {
  return (
    <div className={styles.wrap} style={stepWidth ? { '--step-width': stepWidth } : undefined}>
      <div className={styles.row}>
        <ol className={styles.steps}>
          {steps.map(({ label, loopsBack, pending, note }) => (
            <li key={label} className={[styles.step, pending && styles.pending].filter(Boolean).join(' ')}>
              {label}
              {note && <span className={styles.stepNote}>{note}</span>}
              {loopsBack && <IterateLoop />}
            </li>
          ))}
        </ol>
      </div>
      {foundation && <p className={styles.foundation}>{foundation}</p>}
      {description && <p className="visually-hidden">{description}</p>}
    </div>
  );
}
