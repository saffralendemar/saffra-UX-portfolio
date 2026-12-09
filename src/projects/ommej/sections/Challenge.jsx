import { Callout } from '../../../components/case-study';
import shared from '../../../components/case-study/CaseLayout.module.css';
import styles from './Challenge.module.css';

/** section/challenge */
export default function Challenge() {
  return (
    <section className={`${shared.column} ${styles.row}`} aria-labelledby="ommej-challenge">
      <div className={styles.text}>
        <h3 id="ommej-challenge" className={shared.title}>
          Challenge
        </h3>
        <p className={shared.body}>
          The success of the service depends on children accepting the invitation from social workers and start using
          the app, to provide the professionals with information to support their work. But too many invited children
          never singed up, and social workers struggled to help them get going. That created a risk of churn among the
          municipalities.
        </p>
      </div>
      <Callout eyebrow="North star" compact className={styles.callout}>
        Get 20% more kids from click to account to accepted invitation.
      </Callout>
    </section>
  );
}
