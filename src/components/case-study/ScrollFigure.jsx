import shared from './CaseLayout.module.css';

/**
 * ScrollFigure — a wide diagram that keeps a readable size on small screens and scrolls sideways.
 * The scroller is focusable so keyboard users can scroll it too.
 */
export default function ScrollFigure({ label, minWidth, className, children }) {
  return (
    <div
      className={[shared.scroller, className].filter(Boolean).join(' ')}
      tabIndex={0}
      role="region"
      aria-label={label}
      style={{ '--scroll-min-width': minWidth }}
    >
      <div className={shared.scrollContent}>{children}</div>
    </div>
  );
}
