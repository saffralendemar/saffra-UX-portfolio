import Button from '../../../components/ui/Button';
import { ArrowDownIcon } from '../../../components/ui/icons';
import { MetaList } from '../../../components/case-study';
import Media from '../../../components/media/Media';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Solution.module.css';

/** overlay/flow-arrows — two QR entry points joining into the web onboarding. */
function FlowArrows() {
  return (
    <svg className={styles.arrows} viewBox="0 0 120 322" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="2" d="M1 1H53.7234C64.4355 1 69.7915 7.70501 69.7915 21.115V133.885C69.7915 147.295 75.1475 154 85.8596 154H119" />
        <path strokeWidth="2" d="M20 321.2H54C64.6667 321.2 70 315.867 70 305.2V169.7C70 159.033 75.3333 153.7 86 153.7" />
        <path strokeWidth="1.5" d="M112 147.7L119 153.7L112 159.7" />
      </g>
    </svg>
  );
}

function Step({ caption, className, children }) {
  return (
    <figure className={[styles.step, className].filter(Boolean).join(' ')}>
      {children}
      <figcaption className={shared.caption}>{caption}</figcaption>
    </figure>
  );
}

/** section/solution — overview, project facts and the solution-flow showcase. */
export default function Solution() {
  return (
    <section className={`${shared.column} ${styles.section}`} aria-labelledby="ommej-solution">
      <div className={styles.intro}>
        <div className={styles.text}>
          <h3 id="ommej-solution" className={shared.title}>
            Solution <span className={shared.titleAside}>(overview)</span>
          </h3>
          <div className={styles.body}>
            <div className={styles.paragraphs}>
              <p className={shared.body}>
                To help more children join, ideally during the meeting with their social worker, we added a QR code that
                works in the office and in the field. I also made email and text invitations clearer and put invitation
                options up front in admin.
              </p>
              <p className={shared.body}>
                For children, I added a short web onboarding, split sign-up and login, and moved profile setup to later.
                The invitation is now 7 clicks away instead of 15.
              </p>
            </div>
            <Button
              href="#ommej-shipped"
              className={styles.link}
              variant="link"
              size="sm"
              textColor="var(--color-brand)"
              icon={<ArrowDownIcon size={20} />}
            >
              View full solution
            </Button>
          </div>
        </div>
        <MetaList
          className={styles.meta}
          items={[
            { label: 'Team', value: 'Product Design (me), Developer' },
            { label: 'Time', value: '8 weeks' },
            { label: 'Year', value: '2026' },
          ]}
        />
      </div>

      <figure className={styles.showcase}>
        <div className={styles.card}>
          <div className={styles.stage}>
            <div className={styles.channels}>
              <Step caption="QR code on the go">
                <Media
                  src="/images/ommej/qr-on-the-go.webp"
                  box={{ width: 113.5, height: 242 }}
                  bleed={[8.5, 12, 16.5, 13]}
                  alt="A QR code shown on the social worker's screen, inviting the child to scan it and get started."
                />
              </Step>
              <Step caption="QR code to hand over">
                <Media
                  src="/images/ommej/qr-hand-over.webp"
                  box={{ width: 154.5, height: 218.5 }}
                  bleed={[8.5, 13, 17.5, 13]}
                  alt="A printed information sheet for the child, answering what Ommej is and who sees the answers, with a QR code to scan."
                />
              </Step>
            </div>

            <FlowArrows />

            <div className={styles.phones}>
              <Step caption="Onboarding on the web" className={styles.phone}>
                <Media
                  src="/images/ommej/phone-onboarding.webp"
                  box={{ width: 220, height: 451.7 }}
                  bleed={[84.5, 62, 183, 186]}
                  alt="The first web onboarding screen: “Hi there! How are you?” with a Next button."
                />
              </Step>
              <span className={styles.ellipsis} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <Step caption="Invitation" className={`${styles.phone} ${styles.invitation}`}>
                <span className={styles.badge}>
                  <span className={styles.pill}>Reached in 7 clicks, down from 15</span>
                  <span className={styles.stem} aria-hidden="true" />
                </span>
                <Media
                  src="/images/ommej/phone-invitation.webp"
                  box={{ width: 223, height: 457.8 }}
                  bleed={[85.5, 62.5, 185, 188.5]}
                  alt="The invitation in the app: a social worker asks to see the child's answers, with Accept and No thanks buttons."
                />
              </Step>
            </div>
          </div>
        </div>
        <figcaption className={styles.note}>Launched 2026, result still being measured</figcaption>
      </figure>
    </section>
  );
}
