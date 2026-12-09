import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Chevron from './Chevron';
import styles from './NavDropdown.module.css';

/** Hover intent: how long the pointer must rest on the trigger before the panel opens. */
const OPEN_DELAY = 100;
/** Grace period after the pointer leaves, so moving into the panel doesn't flicker. */
const CLOSE_DELAY = 150;

/**
 * A disclosure-style nav dropdown: a button that shows a panel of links.
 *
 * items: [{ key, title, description?, icon?, to? | href?, onSelect?(event) }]
 *  - `to` renders a router <Link>; `href` a plain <a>. `onSelect` runs on click (it may preventDefault).
 */
export default function NavDropdown({ label, items, active = false }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const timer = useRef(null);
  const openedByHover = useRef(false);

  const clearTimer = () => {
    clearTimeout(timer.current);
    timer.current = null;
  };

  const itemEls = () => Array.from(rootRef.current?.querySelectorAll('[data-nav-item]') ?? []);

  const focusItem = (index) => {
    // The panel is visibility:hidden until the open state renders, so wait a frame.
    requestAnimationFrame(() => {
      const els = itemEls();
      els[(index + els.length) % els.length]?.focus();
    });
  };

  const close = useCallback((returnFocus = false) => {
    clearTimer();
    setOpen(false);
    openedByHover.current = false;
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => clearTimer, []);

  // Clicking outside closes the panel.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  const onPointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimer();
    if (open) return;
    timer.current = setTimeout(() => {
      openedByHover.current = true;
      setOpen(true);
    }, OPEN_DELAY);
  };

  const onPointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimer();
    if (!open) return;
    timer.current = setTimeout(() => close(), CLOSE_DELAY);
  };

  const onTriggerClick = (event) => {
    clearTimer();
    // A click right after hover-open shouldn't snap the panel shut again.
    if (open && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    const next = !open;
    setOpen(next);
    // event.detail === 0 means Enter/Space (keyboard), so move focus into the panel.
    if (next && event.detail === 0) focusItem(0);
  };

  const onTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      focusItem(0);
    } else if (event.key === 'Escape' && open) {
      close(true);
    }
  };

  const onPanelKeyDown = (event) => {
    const els = itemEls();
    const index = els.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem(index - 1);
    }
  };

  // Tabbing out of the last item (or anywhere outside) closes the panel.
  const onBlur = (event) => {
    if (open && !rootRef.current?.contains(event.relatedTarget)) close();
  };

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-open={open || undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        data-active={active || undefined}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onTriggerClick}
        onKeyDown={onTriggerKeyDown}
      >
        {label}
        <Chevron className={styles.chevron} />
      </button>

      <div id={panelId} className={styles.panel} onKeyDown={onPanelKeyDown}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.key} className={styles.entry}>
              <NavItem
                item={item}
                onNavigate={(event) => {
                  item.onSelect?.(event);
                  close();
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** One dropdown row: optional icon, title and a one-line description. Also used in the mobile menu. */
export function NavItem({ item, onNavigate, className = styles.item }) {
  const content = (
    <>
      {item.icon && (
        <span className={styles.icon} aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className={styles.text}>
        <span className={styles.title}>{item.title}</span>
        {item.description && <span className={styles.description}>{item.description}</span>}
      </span>
    </>
  );

  if (item.to) {
    return (
      <Link to={item.to} className={className} data-nav-item onClick={onNavigate}>
        {content}
      </Link>
    );
  }
  return (
    <a href={item.href} className={className} data-nav-item onClick={onNavigate} {...item.linkProps}>
      {content}
    </a>
  );
}
