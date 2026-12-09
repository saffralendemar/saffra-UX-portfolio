import Button from '../ui/Button';
import { ExternalLinkIcon } from '../ui/icons';
import { experience, education, thesis } from '../../content/site';
import shared from './shared.module.css';
import styles from './ExperienceSection.module.css';

/** item/… — role and dates on one line, then organisation and (optionally) a description. */
function Item({ role, roleNote, org, dates, description }) {
  return (
    <li className={styles.item}>
      <div className={styles.itemHeader}>
        <h3 className={styles.role}>
          {role}
          {roleNote && <span className={styles.roleNote}> {roleNote}</span>}
        </h3>
        {dates && <p className={styles.dates}>{dates}</p>}
      </div>
      <p className={styles.org}>{org}</p>
      {description && <p className={styles.description}>{description}</p>}
    </li>
  );
}

/** section/experience (Figma 217:3501) — work history, education and the thesis card. */
export default function ExperienceSection() {
  return (
    <section className={`${shared.panel} ${shared.card} ${styles.section}`} aria-labelledby="experience-title">
      {/* experience/work */}
      <div className={styles.work}>
        <h2 id="experience-title" className={shared.title}>
          Experience
        </h2>
        <ul className={`${shared.list} ${styles.items}`}>
          {experience.map((item) => (
            <Item key={item.org} {...item} />
          ))}
        </ul>
      </div>

      {/* experience/education-row */}
      <div className={styles.educationRow}>
        <div className={styles.education}>
          <h2 id="education-title" className={shared.title}>
            Education
          </h2>
          <ul className={`${shared.list} ${styles.items}`} aria-labelledby="education-title">
            {education.map((item) => (
              <Item key={item.role} {...item} />
            ))}
          </ul>
        </div>

        {/* card/thesis */}
        <article className={styles.thesis} aria-labelledby="thesis-title">
          <p className={styles.thesisTag}>{thesis.tag}</p>
          <h3 id="thesis-title" className={styles.thesisTitle}>
            {thesis.title}
          </h3>
          <p className={styles.thesisBody}>{thesis.body}</p>
          {thesis.url && (
            <Button
              href={thesis.url}
              variant="link"
              size="sm"
              textColor="var(--color-brand)"
              icon={<ExternalLinkIcon size={20} />}
            >
              {thesis.linkLabel}
              <span className="visually-hidden">: {thesis.title} (opens in a new tab)</span>
            </Button>
          )}
        </article>
      </div>
    </section>
  );
}
