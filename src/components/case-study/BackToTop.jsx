import { useEffect, useState } from 'react';
import { ArrowDownIcon } from '../ui/icons';
import styles from './BackToTop.module.css';

const SHOW_AFTER = 400; // px scrolled before the button appears
const RADIUS = 27;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * BackToTop — floating button in the bottom right corner of case pages.
 * The ring around it shows how far down the page you are.
 */
export default function BackToTop() {
  const [{ visible, progress, lift }, setScroll] = useState({ visible: false, progress: 0, lift: 0 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const footer = document.querySelector('main ~ footer');
      setScroll({
        visible: window.scrollY > SHOW_AFTER,
        progress: max > 0 ? Math.min(1, window.scrollY / max) : 0,
        // How much of the footer is on screen; the button rides above it so it never covers its links.
        lift: footer ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top) : 0,
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // The page grows while the case study and its images load.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Move keyboard focus to the top too, before the button hides again.
    document.getElementById('main')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      aria-label="Back to top"
      onClick={toTop}
      style={{ '--lift': `${lift}px` }}
    >
      <svg className={styles.ring} viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <circle
          className={styles.progress}
          cx="30"
          cy="30"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      {/* the glyph fills half of the icon box, so 28 gives a 14px arrow */}
      <ArrowDownIcon size={28} className={styles.arrow} />
    </button>
  );
}
