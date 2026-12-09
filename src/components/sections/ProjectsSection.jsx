import ProjectList from '../projects/ProjectList';
import { anchors } from '../../content/site';
import shared from './shared.module.css';
import styles from './ProjectsSection.module.css';

/** section/projects — "Projects" and the project cards in a 1062px column (Figma 217:2926). */
export default function ProjectsSection({ projects }) {
  return (
    <section id={anchors.projects} className={`${shared.panel} ${styles.section}`} aria-labelledby="projects-title">
      <div className={styles.content}>
        <h2 id="projects-title" className={shared.title}>
          Projects
        </h2>
        <ProjectList projects={projects} />
      </div>
    </section>
  );
}
