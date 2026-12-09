import { BulletList, Callout, Eyebrow } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

/** section/test — the think-out-loud evaluation and its insights. */
export default function Test() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="cm-test">
      <div className={shared.textRow}>
        <div className={styles.blocks}>
          <h2 id="cm-test" className={shared.title}>
            Testing
          </h2>
          <div className={styles.block}>
            <Eyebrow as="h3">Think out loud</Eyebrow>
            <p className={shared.body}>
              As a designer it’s easy to become blinded by personal preferences. It’s important that the system meets
              the user’s needs in order to be truly useful. Therefore a think out loud evaluation was conducted with
              multiple (new) users to gather valuable insights for iteration.
            </p>
          </div>
          <div className={styles.block}>
            <Eyebrow as="h3">Insights</Eyebrow>
            <BulletList
              gap={16}
              items={[
                'Decrease amount of clicks before user can access detailed overview and settings from small modal window.',
                'For Ylva, the design is slightly cumbersome and there is an excess of text.',
                'Account symbol was confusing, as there was no account made in the onboarding process. The users prefer the login to be optional.',
                'The flows for overview and settings are lacking coherence between the small and tall modal windows.',
                'The cookie information displayed in small modal window is confusing. What do the numbers mean?',
              ]}
            />
          </div>
        </div>
        <Callout eyebrow="Takeaway" compact>
          The user test generated valuable insights that were incorporated in the iteration.
        </Callout>
      </div>
    </section>
  );
}
