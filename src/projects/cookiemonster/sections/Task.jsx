import { Callout, MetaList } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './sections.module.css';

/** section/task — the task and project facts, then the key question centred under them. */
export default function Task() {
  return (
    <section className={`${shared.column} ${styles.task}`} aria-labelledby="cm-task">
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h2 id="cm-task" className={shared.title}>
            Task
          </h2>
          <p className={shared.body}>
            Cookies are vital for website functionalities, and even user experience, but can also pose privacy risks.
            This is why GDPR was implemented, leading to cookie consent pop-ups on nearly every website today. While
            these pop-ups can disrupt the browsing experience, they are crucial for protecting data privacy. The task in
            this university project was to design a plugin that reveals and manages cookies on websites to raise
            awareness about users&apos; online tracking, while ensuring a smooth browsing experience and reduced
            interruptions.
          </p>
        </div>
        <MetaList
          className={styles.meta}
          items={[
            { label: 'Type', value: 'Individual University Project' },
            { label: 'Time', value: 'Nov. - Dec. 2024 (6 weeks)' },
          ]}
        />
      </div>
      <Callout eyebrow="Key question" compact className={styles.keyQuestion}>
        Is there a way of keeping the browser experience smooth, while ensuring the users data privacy and safety?
      </Callout>
    </section>
  );
}
