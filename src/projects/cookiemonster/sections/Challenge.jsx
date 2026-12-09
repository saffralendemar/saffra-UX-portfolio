import { Callout } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';

/** section/challenge — the task, with the challenge question as a callout. */
export default function Challenge() {
  return (
    <section className={`${shared.column} ${shared.textRow}`} aria-labelledby="cm-challenge">
      <div>
        <h2 id="cm-challenge" className={shared.title}>
          Challenge
        </h2>
        <p className={shared.body}>
          Cookies are vital for website functionalities, and even user experience, but can also pose privacy risks. This
          is why GDPR was implemented, leading to cookie consent pop-ups on nearly every website today. While these
          pop-ups can disrupt the browsing experience, they are crucial for protecting data privacy. The task in this
          university project was to design a plugin that reveals and manages cookies on websites to raise awareness
          about users&apos; online tracking, while ensuring a smooth browsing experience and reduced interruptions.
        </p>
      </div>
      <Callout eyebrow="Key question" compact>
        Is there a way of keeping the browser experience smooth, while ensuring the users data privacy and safety?
      </Callout>
    </section>
  );
}
