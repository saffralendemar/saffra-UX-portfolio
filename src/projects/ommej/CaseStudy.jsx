/*
 * Ommej case study — built from the Figma frame "page/case-ommej/V3" (Portfolio V2, node 212:53103).
 * Each section/… frame in Figma is a component in ./sections, in page order.
 */
import { CaseStudyLayout, ProductTabs } from '../../components/case-study';
import Hero from './sections/Hero';
import ProjectFeature from './sections/ProjectFeature';
import Challenge from './sections/Challenge';
import Solution from './sections/Solution';
import Process from './sections/Process';
import Discover from './sections/Discover';
import Define from './sections/Define';
import Develop from './sections/Develop';
import Test from './sections/Test';
import SolutionDeepDive from './sections/SolutionDeepDive';
import AiConsiderations from './sections/AiConsiderations';
import Improvements from './sections/Improvements';
import styles from './CaseStudy.module.css';

const theme = { accent: '#b0b6f7', highlight: 'var(--color-brand)', background: 'var(--color-bg-page)' };

function AShorterWayIn() {
  return (
    <div className={styles.project}>
      <ProjectFeature />
      <Challenge />
      <Solution />
      <Process />
      <Discover />
      <Define />
      <Develop />
      <Test />
      <SolutionDeepDive />
      <AiConsiderations />
      <Improvements />
    </div>
  );
}

export default function OmmejCaseStudy() {
  return (
    <CaseStudyLayout theme={theme}>
      <div className={styles.page}>
        <Hero />
        <section className={styles.projects} aria-label="Selected projects">
          <ProductTabs
            title="Selected Projects"
            tabs={[
              { label: 'A shorter way in', content: <AShorterWayIn /> },
              { label: 'Not drowning in data' },
              { label: 'Turning data into a story' },
            ]}
          />
        </section>
      </div>
    </CaseStudyLayout>
  );
}
