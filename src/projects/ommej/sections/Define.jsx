import { Callout, Eyebrow } from '../../../components/case-study';
import AiTag from './AiTag';
import Media from '../../../components/media/Media';
import ScrollFigure from '../../../components/case-study/ScrollFigure';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Define.module.css';

const ROLES = [
  {
    name: 'Professional User',
    avatar: 'avatar-professional',
    facts: [['Status', 'Social worker following up interventions (~40% of users)']],
    characteristics: [
      'Meet children in the field or at the office',
      'Varying digital literacy',
      'Didn’t choose the tool – the municipality did',
    ],
    needs: ['Only see what’s within her remit', 'Works on the go', 'Save time'],
  },
  {
    name: 'Main Child User',
    subtitle: 'The child referred by a service',
    avatar: 'avatar-main-child',
    facts: [
      ['Status', 'Invited by social services'],
      ['Age', '8–16, mostly around 12'],
    ],
    characteristics: ['Often in a difficult life situation', 'Short attention span', 'May distrust social workers'],
    needs: ['A fast, frictionless start', 'Clear value – not “another survey”'],
  },
  {
    name: 'Secondary Child User',
    subtitle: 'The self-referred child',
    avatar: 'avatar-secondary-child',
    facts: [
      ['Status', 'Finds Ommej without an invitation'],
      ['Age', '8–16, mostly around 12'],
    ],
    characteristics: ['Seeks help on their own', 'Know nothing about Ommej', 'Shares story voluntarily'],
    needs: ['A self-explanatory introduction', 'A quick sense of value'],
  },
];

/** card/persona — light role card: avatar, name, facts, characteristics and needs. */
function RoleCard({ name, subtitle, avatar, facts, characteristics, needs, className }) {
  return (
    <article className={[styles.role, className].filter(Boolean).join(' ')}>
      <header className={styles.roleHeader}>
        <img className={styles.avatar} src={`/images/ommej/${avatar}.webp`} width="72" height="72" alt="" loading="lazy" />
        <h5 className={styles.roleName}>
          {name}
          {subtitle && <span className={styles.roleSubtitle}>{subtitle}</span>}
        </h5>
      </header>
      <div className={styles.roleContent}>
        <dl className={styles.facts}>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}:</dt> <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.columns}>
          <div>
            <h6 className={styles.columnTitle}>Characteristics</h6>
            <ul className={styles.bullets}>
              {characteristics.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h6 className={styles.columnTitle}>Needs</h6>
            <ul className={styles.bullets}>
              {needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

/** card/flow — a mapped user flow with its role icon. */
function FlowCard({ icon, title, subtitle, image, box, alt }) {
  return (
    <figure className={styles.flow}>
      <figcaption className={styles.flowHeader}>
        <img className={styles.roleIcon} src={`/images/ommej/${icon}.webp`} width="36" height="36" alt="" loading="lazy" />
        <span className={styles.flowTitles}>
          <span className={styles.flowTitle}>{title}</span>
          <span className={styles.flowSubtitle}>{subtitle}</span>
        </span>
      </figcaption>
      <ScrollFigure label={`${title} flow diagram (scrollable)`} minWidth="760px">
        <Media src={`/images/ommej/${image}.webp`} box={box} alt={alt} />
      </ScrollFigure>
    </figure>
  );
}

/** section/define — research synthesis, user roles and the mapped flows. */
export default function Define() {
  const [professional, ...children] = ROLES;
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="ommej-define">
      <div className={shared.header}>
        <h3 id="ommej-define" className={shared.title}>
          Define
        </h3>
        <p className={shared.body}>
          Discovery showed we needed two solutions: one for children and one for professionals. I tuned to the user
          research we had to understand what to build, and for whom.
        </p>
      </div>

      <div className={styles.content}>
        {/* define/synthesis */}
        <div className={styles.synthesis}>
          <div className={`${shared.textRow} ${styles.synthesisRow}`}>
            <div>
              <div className={shared.eyebrowRow}>
                <Eyebrow as="h4">Synthesizing data</Eyebrow>
                <AiTag />
              </div>
              <p className={shared.body}>
                On a startup budget, I started with the feedback we already had. Claude helped me gather 100 insights in
                one repository from different sources. I tagged them by strength of evidence and reviewed the synthesis
                by hand. Some were old, but still held where the product hadn’t changed.
              </p>
            </div>
            <Callout eyebrow="Themes" compact>
              The barriers came early: invites, sign-up and a long first flow.
            </Callout>
          </div>

          <div className={styles.evidence}>
            <Media
              className={styles.repository}
              src="/images/ommej/research-repository.webp"
              box={{ width: 410, height: 474 }}
              bleed={[13.5, 21, 28, 21]}
              alt="A research repository table of user feedback, with each insight tagged by product area, source municipality and type, such as usability issue, pain point or need."
            />
            <svg className={styles.arrow} viewBox="0 0 28 16" fill="none" aria-hidden="true" focusable="false">
              <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8H25" />
                <path d="M19 2L25 8L19 14" />
              </g>
            </svg>
            <Media
              className={styles.board}
              src="/images/ommej/research-board.webp"
              box={{ width: 641, height: 474 }}
              bleed={[8.5, 20.5, 23.5, 20.5]}
              alt="A Miro board titled “The child's way in”, with the insights clustered as sticky notes into themes: children lose energy or don't understand the whole flow, account, log-in and invitation create friction, friction when children get started, and working on the go."
            />
          </div>
        </div>

        {/* define/personas */}
        <div className={styles.personas}>
          <div className={styles.personasRow}>
            <div className={styles.personasIntro}>
              <Eyebrow as="h4">User roles</Eyebrow>
              <p className={shared.body}>
                Ommej serves very different users, from children to professionals. Some children are referred by social
                services, others find the app on their own and voluntarily share their answers with someone they trust. I
                had to design for both.
              </p>
            </div>
            <RoleCard {...professional} className={styles.professional} />
          </div>
          <div className={styles.childRow}>
            {children.map((role) => (
              <RoleCard key={role.name} {...role} />
            ))}
          </div>
        </div>

        {/* define/flows */}
        <div className={styles.flows}>
          <div className={styles.flowsHeader}>
            <Eyebrow as="h4">Mapping the flows</Eyebrow>
            <p className={shared.body}>
              The idea was that children would arrive by link or QR code, move between web and native app, and need their
              account linked to the right case. To make the way from invitation to acceptance smooth, I had to map the
              routes before I could design the screens.
            </p>
          </div>
          <div className={styles.flowList}>
            <FlowCard
              icon="icon-main-child"
              title="Main child User"
              subtitle="First-time user · invited by a social worker"
              image="flow-main-child"
              box={{ width: 1024, height: 556 }}
              alt="Flow map: the social worker creates an invitation, which reaches the child later by email or text link, or during the meeting as a QR code. Both lead to the web app, then onboarding and sign-up or log-in, which are new. After sign-up the invitation modal shows a native app install banner; the child installs from the App Store or Google Play and logs in, or finds the way back through the invitation link or a reminder from the social worker."
            />
            <FlowCard
              icon="icon-account-linking"
              title="Account and case linking"
              subtitle="How a child’s account gets connected to their case"
              image="flow-account-linking"
              box={{ width: 1024, height: 170 }}
              alt="Flow map: the social worker invites by email or phone number, the child clicks the link and creates an account on their own device or another device such as a school computer, and reaches the invitation modal. Accepting links the account to the case; declining leaves them unlinked."
            />
            <p className={styles.flowNote}>One of several flow. Purple steps are new or changed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
