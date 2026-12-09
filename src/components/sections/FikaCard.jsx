import { useLayoutEffect, useRef, useState } from 'react';
import fikaBackground from '../../assets/images/FikaSectionBackground.svg';
import fikaLogomark from '../../assets/images/fika-logomark.svg';
import styles from './FikaCard.module.css';

/**
 * The coffee cup, redrawn from the original icon (211 × 211) so the three wisps of steam can
 * rise out of it on their own.
 */
function CoffeeCup() {
  return (
    <svg viewBox="0 0 211 211" fill="none" className={styles.cup}>
      <g stroke="var(--color-ink-icon)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 94H145V174A20 20 0 0 1 125 194H60A20 20 0 0 1 40 174Z" />
        <path d="M145 94H168A22.5 22.5 0 0 1 168 139H145" />
        {[0, 32, 64].map((dx) => (
          <path
            key={dx}
            className={styles.steam}
            d={`M${60 + dx} 74C${54 + dx} 66 ${54 + dx} 58 ${60 + dx} 50C${66 + dx} 42 ${66 + dx} 30 ${62 + dx} 22`}
          />
        ))}
      </g>
    </svg>
  );
}

/** Width of the original 416 × 406 composition; the stage is drawn at this size and scaled. */
const DESIGN_WIDTH = 416;

/**
 * The "fika" illustration next to the contact details, shown the same way on every page
 * (SVG background + coffee + logomark).
 *
 * It is laid out in fixed pixels, so the whole composition is scaled to the card's width.
 * That keeps the icons sitting on top of the hill at every screen size (scale 1 at full size).
 */
export default function FikaCard() {
  const cardRef = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const update = () => setScale(card.clientWidth / DESIGN_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className={styles.card} aria-hidden="true">
      <div className={styles.stage} style={{ transform: `scale(${scale})` }}>
        <div className={styles.homeCanvas} style={{ backgroundImage: `url(${fikaBackground})` }}>
          <div className={styles.fika}>
            <div className={styles.coffee}>
              <div className={styles.coffeeFlip}>
                <CoffeeCup />
              </div>
            </div>
            <div className={styles.logomark}>
              <img src={fikaLogomark} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
