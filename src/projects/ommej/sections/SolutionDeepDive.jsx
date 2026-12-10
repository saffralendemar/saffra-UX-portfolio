import { Eyebrow } from '../../../components/case-study';
import { Tag } from '../../../components/ui/Tag';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './SolutionDeepDive.module.css';

const SHIPPED = [
  'Flexible QR invitation to the web',
  'Short onboarding',
  'From 15 to 7 clicks to the invitation',
  'Differentiating sign-up and log-in',
  'Improved mail and sms invitation',
  'New ways to invite in admin',
];

const NEXT = ['Less text, more video', 'A small first task', 'A GDPR text for children'];

function StatusTag({ status }) {
  return (
    <ul className={shared.tagList} aria-label="Status">
      <Tag tone={status === 'Launched' ? 'brand' : 'neutral'}>{status}</Tag>
    </ul>
  );
}

/** card/ledger-shipped and card/ledger-next */
function LedgerCard({ status, title, items, tone }) {
  return (
    <article className={`${styles.ledger} ${styles[tone]}`}>
      <StatusTag status={status} />
      <h4 className={styles.ledgerTitle}>{title}</h4>
      <ul className={styles.ledgerList}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

/** A screen panel exported from Figma (gradient background and mockups baked in), with a caption. */
function Shot({ src, width, height, alt, caption, className }) {
  return (
    <figure className={[styles.shot, className].filter(Boolean).join(' ')}>
      <img className={styles.shotImage} src={src} width={width} height={height} alt={alt} loading="lazy" />
      {caption && <figcaption className={styles.shotCaption}>{caption}</figcaption>}
    </figure>
  );
}

function FeatureText({ title, children }) {
  return (
    <div className={styles.featureText}>
      <Eyebrow as="h5">{title}</Eyebrow>
      <p className={shared.body}>{children}</p>
    </div>
  );
}

/** section/solution-deep-dive — ledger, the six shipped changes and the proposals. */
export default function SolutionDeepDive() {
  return (
    <section className={`${shared.panel} ${shared.sectionCard}`} aria-labelledby="ommej-deep-dive">
      <div className={styles.intro}>
        <div className={shared.header}>
          <h3 id="ommej-deep-dive" className={shared.title}>
            Solution <span className={shared.titleAside}>(a deep dive)</span>
          </h3>
          <p className={shared.body}>
            Six changes were shipped in 2026. The usability tests pointed to three more, but budget put further
            development on hold, so I've presented them as proposals.
          </p>
        </div>
        <div className={styles.ledgerRow}>
          <LedgerCard status="Launched" title="Shipped solution" items={SHIPPED} tone="shipped" />
          <LedgerCard status="Proposed" title="What’s next" items={NEXT} tone="next" />
        </div>
      </div>

      {/* deep-dive/shipped */}
      <div className={styles.group}>
        <div className={shared.eyebrowRow}>
          <h4 id="ommej-shipped" className={shared.title}>
            Shipped solution
          </h4>
          <StatusTag status="Launched" />
        </div>

        <div className={styles.features}>
          <article className={styles.feature}>
            <FeatureText title="Flexible QR invitation to the web">
              Many children never opened the link in their email or text, and up to 30% of caseworkers might meet
              children in the field, not at the office. To address both, we added a QR code that can be printed or
              shown on the caseworker's screen. It takes the children straight into onboarding on the web, on any
              device, so they can sign up and accept the invitation during the meeting.
            </FeatureText>
            <Shot
              src="/images/ommej/qr-invitation.webp"
              width="2240"
              height="1448"
              alt="Two QR invitations, a small card to show on the go and an information sheet to hand over, both lead to the web onboarding on a phone that greets the child with “Hejdär! Hur har du det?”"
            />
          </article>

          <article className={styles.feature}>
            <FeatureText title="Short onboarding">
              Usage data showed that many children who clicked the invitation never finished creating an account. So I
              added three short onboarding screens that explain what Ommej is and why it helps. The budget allowed only
              one flow for both invited and self-referred children, so I chose a middle way: copy that balances both
              groups’ needs and an optional video that gives invited children more context connected to social service.
            </FeatureText>
            <Shot
              src="/images/ommej/onboarding-screens.webp"
              width="2240"
              height="1424"
              caption="Onboarding screens"
              alt="Three onboarding screens: “Hi there! How are you?”, “Here you get help to put it into words”, and “You can share your story so someone knows how you are”, with an optional two-minute video for invited children."
            />
          </article>

          <article className={styles.feature}>
            <FeatureText title="From 15 to 7 clicks to invitation">
              Children told us the profile flow felt long and tiring, so I moved profile creation to after sign-up.
              That made room for a short onboarding and still cut the clicks to the invitation from 15 to 7. With
              sign-up on the web, the app download also moved to after the account was created, which removed one more
              step. The sooner a child reaches the invitation, the lower the risk of churn.
            </FeatureText>
            <div className={styles.pair}>
              <Shot
                src="/images/ommej/invitation-modal.webp"
                width="1096"
                height="1424"
                caption="Invitation modal"
                alt="Invitation modal: a social worker's avatar and invitation code with the question “Can I see your answers?” and the buttons Accept and No thanks."
              />
              <Shot
                src="/images/ommej/downloading-modal.webp"
                width="1096"
                height="1424"
                caption="Downloading modal"
                alt="Download modal shown after the account is created: “Download the app, it makes it easier to find your way back”, with Google Play and App Store buttons."
              />
            </div>
          </article>

          <article className={`${styles.feature} ${styles.split}`}>
            <FeatureText title="Differentiating sign-up and log-in">
              Social workers told us that children confused signing up with logging in. I split them into two clear
              paths, so new children are less likely to end up in the wrong place.
            </FeatureText>
            <Shot
              className={styles.splitShot}
              src="/images/ommej/separate-paths.webp"
              width="1082"
              height="1424"
              caption="Separate paths"
              alt="“Are you new here?” screen with two large choices: “Yes! I don't have an account yet” and “Nope, I already have an account”."
            />
          </article>

          <article className={styles.feature}>
            <FeatureText title="New ways to invite in admin">
              I redesigned part of admin to highlight the most important invitation options until the child accepts. I
              also added a tooltip that explains how to use them.
            </FeatureText>
            <Shot
              src="/images/ommej/admin-invites.webp"
              width="2240"
              height="1452"
              caption="Invitation options in admin"
              alt="The case page in the admin tool, where the Manage tab puts the invitation first: send an invitation by phone number or email, and print an information sheet for the child."
            />
          </article>

          <article className={styles.feature}>
            <FeatureText title="Improved mail and sms invitation">
              Few children clicked the invitation link in the email and SMS. So I removed unnecessary information, added
              clear instructions and obvious CTA.
            </FeatureText>
            <Shot
              src="/images/ommej/new-invitations.webp"
              width="2240"
              height="1462"
              caption="New invitations"
              alt="The new invitation email, “Hi! How are you, really?”, with three numbered steps and an Open Ommej button, next to the shorter text message with a link to get started."
            />
          </article>
        </div>
      </div>

      {/* deep-dive/next */}
      <div className={styles.nextBlock}>
        <div className={styles.nextContent}>
          <div className={shared.eyebrowRow}>
            <h4 className={shared.title}>What’s next</h4>
            <StatusTag status="Proposed" />
          </div>
          <div className={styles.ideas}>
            <FeatureText title="Less text, more video">
              In testing, opening with a question the child couldn't answer yet caused confusion, and video was
              preferred over text. Therefore my proposal starts with a warm welcome, cuts the text, and uses a short
              video to explain Ommej to both invited and self-referred children.
            </FeatureText>
            <FeatureText title="A simple first task">
              Many child-friendly apps start with a small task. We cut ours to save clicks, but as one screen with text
              is reduced due to video, I’d bring it back to show the value through interaction.
            </FeatureText>
          </div>
        </div>
        <Shot
          src="/images/ommej/next-concepts.webp"
          width="2240"
          height="1440"
          caption="Info and value within 3 screens with video and simple task instead of text"
          alt="Three proposed screens: “Welcome to Ommej!”, a short video explaining what Ommej is, and a first task asking “How do you feel today?” with six mood choices."
        />
      </div>
    </section>
  );
}
