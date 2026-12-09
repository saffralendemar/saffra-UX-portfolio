import { outsideWork } from '../../content/site';
import shared from './shared.module.css';
import styles from './OutsideWorkSection.module.css';

/** section/outside-work (Figma 217:3491) — a short story and three photos, in the
 * same muted, rounded container as the contact section. */
export default function OutsideWorkSection() {
  return (
    <section className={`${shared.panel} ${styles.section}`} aria-labelledby="outside-work-title">
      <div className={styles.text}>
        <h2 id="outside-work-title" className={shared.title}>
          {outsideWork.title}
        </h2>
        <p className={shared.body}>{outsideWork.body}</p>
      </div>
      <ul className={`${shared.list} ${styles.photos}`}>
        {outsideWork.photos.map((photo) => (
          <li key={photo.src} className={styles.photo}>
            <img src={photo.src} alt={photo.alt} width="341" height="329" loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
