import { Callout, Eyebrow, PersonaCard, ScrollFigure } from '../../../components/case-study';
import Artwork from '../../../components/media/Artwork';
import shared from '../../../components/case-study/CaseLayout.module.css';
import UserJourneys from '../artwork/UserJourneys';
import PersonaAvatar from '../PersonaAvatar';
import RequirementList from '../RequirementList';
import styles from './sections.module.css';

const PERSONAS = [
  {
    persona: 'ylva',
    tagline: 'Untechnical and annoyed',
    name: 'Ylva, 20 yrs',
    description:
      'Ylva is not interested in tech at all, but is super annoyed by the constant pop-ups on every single site. Therefore she is looking for a service that provides automated cookie management on new sites, default settings minimal disruption during the configuration process.',
    painPoint: 'Annoying pop-ups and disturbed browsing experience.',
  },
  {
    persona: 'paula',
    tagline: 'Anxious privacy-conscious woman',
    name: 'Paula, 35 yrs',
    description:
      'Paula, with moderate technical knowledge, is anxious about online privacy. She seeks a service balancing cookie customization and browsing efficiency. She prefers a user-friendly interface respecting her browsing experience.',
    painPoint: 'Privacy concerns and lack of control.',
  },
  {
    persona: 'eric',
    tagline: 'Tech-savvy man who wants more',
    name: 'Eric, 40 yrs',
    description:
      'Eric, a software developer, is knowledgeable about privacy management, and prefers clear, detailed information about cookie types and duration. He wants the ability to configure preferences for each site individually.',
    painPoint: 'Lack of system control and feeling dictated by the system.',
  },
];

const REQUIREMENTS = [
  { text: 'Total automation of cookie management', personas: ['ylva'] },
  { text: 'Clear all cookies option easily available', personas: ['ylva', 'paula'] },
  { text: 'Customised onboarding experience', personas: ['ylva', 'eric'] },
  { text: 'Visualization of protection status', personas: ['paula', 'eric'] },
  { text: 'See number of cookies', personas: ['paula', 'eric'] },
  { text: 'Whitelist option for exceptions', personas: ['paula', 'eric'] },
  { text: 'See user profile based on gathered data', personas: ['paula'], dropped: true },
  { text: 'Other browsing data cleanup options', personas: ['eric'], dropped: true },
  { text: 'Cache cleanup options', personas: ['eric'], dropped: true },
];

/** section/define — users, personas, user journeys and requirements. */
export default function Define() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="cm-define">
      <h2 id="cm-define" className={shared.title}>
        Define
      </h2>

      <div className={shared.textRow}>
        <div className={styles.blocks}>
          <div className={styles.block}>
            <Eyebrow as="h3">Users</Eyebrow>
            <p className={shared.body}>
              The empathize phase is all about understanding the users, requiring the designer to step into their shoes.
              Therefore a focus group discussion with 3 participants from different tech levels was held to give me an
              idea of their individual needs and pain points. Of course, 3 people can’t cover every issue, but it was a
              compromise to work within my time constraints.
            </p>
          </div>
          <div className={styles.block}>
            <Eyebrow as="h3">Personas</Eyebrow>
            <p className={shared.body}>
              The focus group discussion became a perfect bridge into persona creation. As I was lacking real data, I
              made validated assumptions based on the focus group discussion, research on the web and by basically just
              asking suitable people in my surrounding. I wanted to create a multi-user system for 3 different personas,
              but time limited me to mainly focus on Ylva and Paula.
            </p>
          </div>
          <div className={styles.block}>
            <Eyebrow as="h3">Common underlying need</Eyebrow>
            <p className={shared.body}>
              It was important to me to discover the underlying need the personas had in common, as it’s vital to
              creating useful and successful design for the users. This need was a faithful companion through the entire
              design journey: One desires to feel safe, updated, and in control, while avoiding the feeling of being
              surveilled and manipulated.
            </p>
          </div>
        </div>
        <Callout eyebrow="Common need" compact>
          The user desires to feel safe, updated, and in control, while avoiding the feeling of being surveilled and
          manipulated.
        </Callout>
      </div>

      <div className={styles.block}>
        <Eyebrow as="h3">Main personas</Eyebrow>
        <ul className={styles.personas}>
          {PERSONAS.map(({ persona, ...card }) => (
            <li key={persona}>
              <PersonaCard icon={<PersonaAvatar persona={persona} size={56} />} {...card} />
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <div className={`${styles.block} ${styles.text}`}>
          <Eyebrow as="h3">User journeys</Eyebrow>
          <p className={shared.body}>
            Considering the different personas, I tailored 3 user journeys to better suit their individual needs and
            pain points. I also adjusted the scope of the journeys to align with the time frame of the project.
          </p>
        </div>
        <ScrollFigure label="User journeys (scrollable)" minWidth="760px">
          <Artwork width={1060} label="User journeys for onboarding, settings and overview, branching by persona">
            <UserJourneys />
          </Artwork>
        </ScrollFigure>
      </div>

      <div className={shared.textRow}>
        <div>
          <Eyebrow as="h3">Requirements</Eyebrow>
          <p className={shared.body}>
            Throughout all the phases of the design process I extracted requirements, filtered them through the personas
            and then prioritised them to align with the project timeline. Here are a few examples of the results:
          </p>
          <RequirementList items={REQUIREMENTS} />
        </div>
        <Callout eyebrow="Method" compact>
          Requirements were extracted and filtered through the personas.
        </Callout>
      </div>
    </section>
  );
}
