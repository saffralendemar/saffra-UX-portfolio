import { Eyebrow } from '../../../components/case-study';
import AiTag from './AiTag';
import Media from '../../../components/media/Media';
import ScrollFigure from '../../../components/case-study/ScrollFigure';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Develop.module.css';

const SKETCHES = [
  'Notebook page of hand-drawn wireframes: onboarding variants with a video, an explainer and a first question.',
  'Notebook page of hand-drawn wireframes: two onboarding journeys built around short videos.',
  'Notebook page of hand-drawn wireframes: onboarding screens with illustrations and notes on what each screen explains.',
  'Notebook page of hand-drawn wireframes: the full route from welcome through sign-up, the GDPR text and the invitation.',
];

/** section/develop — sketching, AI-assisted ideation and prototyping. */
export default function Develop() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.card}`} aria-labelledby="ommej-develop">
      <div className={styles.intro}>
        <h3 id="ommej-develop" className={shared.title}>
          Develop
        </h3>
        <div className={styles.sketching}>
          <div className={styles.sketchingHeader}>
            <Eyebrow as="h4">Sketching</Eyebrow>
            <p className={shared.body}>I explored by hand first, to not get biased by AI.</p>
          </div>
          <ul className={styles.sketches}>
            {SKETCHES.map((alt, index) => (
              <li key={alt}>
                <img src={`/images/ommej/sketch-${index + 1}.webp`} width="520" height="720" alt={alt} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.ideation}>
        <div className={styles.ideationHeader}>
          <div className={shared.eyebrowRow}>
            <Eyebrow as="h4">Ideation</Eyebrow>
            <AiTag />
          </div>
          <p className={`${shared.body} ${styles.text}`}>
            I then I prompted my ideas into Claude, Figma Make and Stitch, as well as explored the tool’s own ideas. I
            picked out what I liked and ideated back and forth to the canvas.
          </p>
        </div>
        <ScrollFigure label="Ideation board (scrollable)" minWidth="760px">
          <img
            className={shared.image}
            src="/images/ommej/ideation-board.webp"
            width="2240"
            height="1070"
            loading="lazy"
            alt="Ideation board with two rows of onboarding screens generated from the same prompt, one with Figma Make's default model and one with Claude, each with review comments on what to keep."
          />
        </ScrollFigure>
      </div>

      <div className={styles.prototyping}>
        <div className={styles.prototypingText}>
          <div className={shared.eyebrowRow}>
            <Eyebrow as="h4">Prototyping</Eyebrow>
            <AiTag />
          </div>
          <p className={shared.body}>
            After the flows was Identified it was time to validate the design, so I made mid-fidelity prototype for
            testing internally and externally. I saved a lot of time using Claude to create interactivity.
          </p>
        </div>
        <ScrollFigure label="Mid-fidelity prototype screens (scrollable)" minWidth="760px">
          <Media
            src="/images/ommej/prototype-screens.webp"
            box={{ width: 1089.5, height: 391 }}
            bleed={[8, 7, 23, 29.5]}
            alt="Five mid-fidelity prototype screens: “How are you, really?”, “A step towards getting help” with a video for invited children, a sample mood question, “Are you new here?” with sign-up or log-in, and the invitation asking to see the child's answers."
          />
        </ScrollFigure>
      </div>
    </section>
  );
}
