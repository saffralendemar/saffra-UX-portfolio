import { useEffect, useRef, useState } from 'react';
import FikaCard from './FikaCard';
import { CopyIcon } from '../ui/icons';
import { site, contact, anchors } from '../../content/site';
import shared from './shared.module.css';
import styles from './ContactSection.module.css';

/**
 * contact/row-… — the value (email as a mailto link, phone as a tel link) and a button that
 * copies it (Figma icon/copy: "Use for copy-to-clipboard actions"). A polite live region
 * confirms the copy for screen-reader users.
 */
function ContactRow({ label, value, href }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <li className={styles.row}>
      <button type="button" className={styles.copy} onClick={copy} aria-label={`Copy ${label}`}>
        <CopyIcon size={24} />
      </button>
      <a href={href} className={styles.value}>
        {value}
      </a>
      <span className={styles.copied} role="status">
        {copied ? 'Copied' : ''}
      </span>
    </li>
  );
}

/** section/contact (Figma 217:3564) — "Great conversations start with a Swedish fika". Closes every page. */
export default function ContactSection() {
  return (
    <section
      id={anchors.contact}
      className={`${shared.panel} ${styles.section}`}
      aria-labelledby="contact-title"
    >
      <FikaCard />
      <div className={styles.text}>
        <div className={styles.copyBlock}>
          <h2 id="contact-title" className={styles.title}>
            {contact.headline.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h2>
          <p className={styles.body}>{contact.body}</p>
        </div>
        <ul className={`${shared.list} ${styles.list}`}>
          <ContactRow label="email address" value={site.email} href={`mailto:${site.email}`} />
          <ContactRow label="phone number" value={site.phone} href={`tel:${site.phone.replace(/\s/g, '')}`} />
        </ul>
      </div>
    </section>
  );
}
