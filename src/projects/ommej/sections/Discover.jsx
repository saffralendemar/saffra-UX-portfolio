import { BulletList, Callout, Eyebrow } from '../../../components/case-study';
import Media from '../../../components/media/Media';
import ScrollFigure from '../../../components/case-study/ScrollFigure';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Discover.module.css';

/** section/discover — usage data, interviews and the heuristic evaluation of the original flow. */
export default function Discover() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="ommej-discover">
      <div className={styles.content}>
        <h3 id="ommej-discover" className={shared.title}>
          Discover
        </h3>
        <div className={shared.textRow}>
          <div>
            <Eyebrow as="h4">Usage data</Eyebrow>
            <div className={styles.usageBody}>
              <p className={shared.body}>
                When checking the statistics we saw that the problem was not too few answers amongst the kids that got
                into the app, the challenge was to get them started. They clearly dropped off at two points:
              </p>
              <BulletList gap={0} items={['Opening the invitation link', 'After opening the link, creating an account']} />
            </div>
          </div>
          <Callout eyebrow="Insight" compact>
            The real drop-off happened before the app even started.
          </Callout>
        </div>
      </div>

      <div className={shared.textRow}>
        <div>
          <Eyebrow as="h4">Interviews</Eyebrow>
          <p className={shared.body}>
            I interviewed two social workers in a role we hadn’t designed for before. They showed us that professionals
            may also meet children at home, in a car, or at an activity. We estimated that this could apply to up to 30%
            of them, after reviewing staff roles across the organizations that use Ommej.
          </p>
        </div>
        <Callout eyebrow="Insight" compact>
          Up to 30% of professionals meet children outside the office.
        </Callout>
      </div>

      <figure className={styles.evaluation}>
        <figcaption className={styles.boardHeader}>
          <Eyebrow as="h4">Heuristic evaluation</Eyebrow>
          <span className={styles.boardLabel}>Original flow</span>
        </figcaption>
        <ScrollFigure label="Heuristic evaluation of the original flow (scrollable)" minWidth="880px">
          <Media
            src="/images/ommej/heuristic-evaluation.webp"
            box={{ width: 1050, height: 499 }}
            bleed={[12, 28, 4.5, 28]}
            alt="The original sign-up flow, nine screens from the welcome screen through account creation, avatar and profile questions to the invitation, with review comments: the button is inconsistent and too dominant for first-time users, the screen is too hard to find, the information text is too long for a child, profile building is too heavy before the invitation is accepted, and the invitation code is confusing and the sender feels anonymous and scary."
          />
        </ScrollFigure>
      </figure>
    </section>
  );
}
