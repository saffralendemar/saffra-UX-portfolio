import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import TagList from '../ui/Tag';
import styles from './ProjectCard.module.css';

/**
 * The exported mockup includes its drop shadow, which reaches further right and down than
 * up and left. The image is placed inside a box the size of the devices alone (the shadow
 * hangs outside it), so centring that box centres the devices — as on the Ommej case card.
 * Devices show at their Figma size, so a phone is about as wide in every card.
 */
function deviceStyle({ width, height, devices: d }) {
  const deviceWidth = width - d.left - d.right;
  const deviceHeight = height - d.top - d.bottom;
  const pct = (value, of) => `${(value / of) * 100}%`;
  return {
    '--device-max-width': `${deviceWidth}px`,
    '--device-ratio': `${deviceWidth} / ${deviceHeight}`,
    '--image-left': pct(-d.left, deviceWidth),
    '--image-top': pct(-d.top, deviceHeight),
    '--image-width': pct(width, deviceWidth),
  };
}

/**
 * ProjectCard — Figma card/project-… (Home/V3): tags, mockup + title and summary, and a
 * CTA in the footer. Colours come from each project's `card` data.
 *
 * Published projects: the CTA is the card's single link; clicking anywhere else on the card
 * follows it too (mouse convenience — keyboard and screen-reader users get the link).
 * Coming-soon projects: no link, the CTA is a static label.
 */
export default function ProjectCard({ project, headingLevel = 3 }) {
  const navigate = useNavigate();
  const { card } = project;
  const Heading = `h${headingLevel}`;
  const titleId = `project-${project.slug}-title`;
  const published = project.status !== 'coming-soon';

  return (
    <article
      className={styles.card}
      data-linked={published || undefined}
      aria-labelledby={titleId}
      onClick={
        published
          ? (event) => {
              if (event.defaultPrevented || event.target.closest('a') || window.getSelection()?.toString()) return;
              navigate(project.path);
            }
          : undefined
      }
      style={{ '--card-gradient': card.gradient, '--card-ink': card.textColor }}
    >
      <TagList tags={card.tags} size="tag" tone={card.tagTone} label={`${project.title} tags`} />

      <div className={styles.body}>
        <div className={styles.media} style={deviceStyle(card.image)}>
          <div className={styles.devices}>
            <img
              src={card.image.src}
              alt={card.image.alt}
              width={card.image.width}
              height={card.image.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className={styles.text}>
          <Heading id={titleId} className={styles.title}>
            {project.title}
          </Heading>
          <p className={styles.summary}>{card.summary}</p>
        </div>
      </div>

      <div className={styles.footer}>
        {published ? (
          <Button to={project.path} color={card.buttonColor} aria-label={`${card.cta} – ${project.title}`}>
            {card.cta}
          </Button>
        ) : (
          <Button color={card.buttonColor}>
            {card.cta}
          </Button>
        )}
      </div>
    </article>
  );
}
