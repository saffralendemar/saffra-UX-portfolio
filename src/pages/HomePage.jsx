/*
 * Home page — built from the Figma frame "Home/V3" (Portfolio V2, node 217:2913).
 * Each section/… frame in Figma is a section component, in page order.
 */
import PageMeta from '../components/layout/PageMeta';
import HomeHero from '../components/sections/HomeHero';
import ProjectsSection from '../components/sections/ProjectsSection';
import AboutSection from '../components/sections/AboutSection';
import OutsideWorkSection from '../components/sections/OutsideWorkSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ContactSection from '../components/sections/ContactSection';
import { anchors } from '../content/site';
import { projects } from '../projects';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <PageMeta />
      <div className={styles.intro}>
        <HomeHero />
        <ProjectsSection projects={projects} />
      </div>
      <AboutSection id={anchors.about} />
      <OutsideWorkSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
