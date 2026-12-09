import { Eyebrow, ScrollFigure } from '../../../components/case-study';
import Artwork from '../../../components/media/Artwork';
import shared from '../../../components/case-study/CaseLayout.module.css';
import PhysicalSketches from '../artwork/PhysicalSketches';
import DigitalSketches from '../artwork/DigitalSketches';
import Wireflow from '../artwork/Wireflow';
import styles from './sections.module.css';

/** section/prototype (Ommej's Develop) — physical and digital sketching, then the wireflows. */
export default function Develop() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard} ${styles.groupCard}`} aria-labelledby="cm-prototype">
      <div className={styles.group}>
        <h2 id="cm-prototype" className={shared.title}>
          Prototype
        </h2>
        <div className={`${styles.block} ${styles.text}`}>
          <Eyebrow as="h3">Physical sketching</Eyebrow>
          <p className={shared.body}>
            During this phase, I used physical sketches for speed and digital sketches for efficient duplication. The
            challenge above allowed me to stay focused on the task while ideating.
          </p>
        </div>
        <ScrollFigure label="Physical sketches (scrollable)" minWidth="760px">
          <Artwork width={1061} label="Four pages of physical sketches, each tagged with the personas it addresses">
            <PhysicalSketches />
          </Artwork>
        </ScrollFigure>
      </div>

      <div className={styles.group}>
        {/* The artwork carries its own "Digital sketching" title. */}
        <h3 className="visually-hidden">Digital sketching</h3>
        <ScrollFigure label="Digital sketches (scrollable)" minWidth="760px">
          <Artwork width={1249} label="Digital sketches of the plugin connected by persona-coloured user paths">
            <DigitalSketches />
          </Artwork>
        </ScrollFigure>
      </div>

      <div className={styles.group}>
        <div className={`${styles.block} ${styles.text}`}>
          <Eyebrow as="h3">Wireflows</Eyebrow>
          <p className={shared.body}>
            The sketches were transferred into Figma and the wireframes were connected to prepare for the test phase.
            Underneath shows an example of how I was working with the wireflow for the onboarding process.
          </p>
        </div>
        <ScrollFigure label="Onboarding wireflow (scrollable)" minWidth="760px">
          <Artwork
            width={1064}
            align="center"
            label="Wireflow of the onboarding: welcome dialog, user-type choice and the resulting settings screens for each persona"
          >
            <Wireflow />
          </Artwork>
        </ScrollFigure>
      </div>
    </section>
  );
}
