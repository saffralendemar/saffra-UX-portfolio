/*
 * CookieMonster case study in the new case UI, following the Ommej case (Figma page/case-ommej/V3).
 * Each section is a component in ./sections, in page order. Copy is the original case's;
 * the Figma-generated illustrations live in ./artwork.
 */
import { CaseStudyLayout } from '../../components/case-study';
import Hero from './sections/Hero';
import Challenge from './sections/Challenge';
import Solution from './sections/Solution';
import Process from './sections/Process';
import Discover from './sections/Discover';
import Define from './sections/Define';
import Develop from './sections/Develop';
import Test from './sections/Test';
import SolutionDeepDive from './sections/SolutionDeepDive';
import Improvements from './sections/Improvements';
import styles from './CaseStudy.module.css';

const theme = {
  accent: 'var(--color-cookiemonster-accent)',
  accentSoft: 'var(--color-bg-tint)',
  gradient: 'var(--gradient-cookiemonster)',
  highlight: 'var(--color-brand)',
  background: 'var(--color-bg-page)',
};

export default function CookieMonsterCaseStudy() {
  return (
    <CaseStudyLayout theme={theme}>
      <div className={styles.page}>
        <Hero />
        <Challenge />
        <Solution />
        <Process />
        <Discover />
        <Define />
        <Develop />
        <Test />
        <SolutionDeepDive />
        <Improvements />
      </div>
    </CaseStudyLayout>
  );
}
