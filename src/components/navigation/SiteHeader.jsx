import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import NavDropdown, { NavItem } from './NavDropdown';
import { site, anchors, homeHero } from '../../content/site';
import { projects } from '../../projects';
import { useScrollState } from '../../hooks/useScrollState';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';
import styles from './SiteHeader.module.css';

const HOME_SECTIONS = [anchors.projects, anchors.about];

/**
 * Projects/About dropdowns (and the case-study list in the mobile menu). Switched off for now:
 * the nav only links to the sections of the one-page home. Set to true to bring them back.
 */
const SHOW_DROPDOWNS = false;

/**
 * Fixed global header, matching the Figma Nav component.
 *
 * At the top of the page it is a full-width, transparent bar. After ~100px of scroll it morphs
 * into a floating white pill (narrower, shorter, with a soft shadow) and morphs back near the top.
 * Only a background layer (opacity, radius, shadow) and the bar's max-width/padding animate, and
 * the header is fixed, so page content never moves.
 */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);
  const goToSection = useSectionNavigation();
  const scroll = useScrollState({ heroId: isHome ? 'home-hero' : null, sectionIds: isHome ? HOME_SECTIONS : [] });

  const pastHero = isHome ? scroll.pastHero : true;
  const active = isHome ? scroll.active : pathname.startsWith('/projects') ? 'projects' : pathname === '/about' ? 'about' : null;

  useEffect(() => setMenuOpen(false), [pathname]);

  // Mobile menu: Esc closes and returns focus to the menu button; a click outside closes.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const toSection = (id, path) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    goToSection(id, path);
  };

  const projectItems = projects.map((project) => ({
    key: project.slug,
    title: project.title,
    description: project.description,
    to: project.path,
  }));

  const projectsMenu = [
    ...projectItems,
    {
      key: 'all-projects',
      title: 'All projects',
      description: 'The overview on the home page.',
      href: `/#${anchors.projects}`,
      onSelect: toSection(anchors.projects, '/'),
    },
  ];

  const aboutMenu = [
    {
      key: 'about-page',
      title: 'About me',
      description: 'Background, design principles and passions.',
      to: '/about',
      icon: <img src={homeHero.portrait.src} alt="" />,
    },
    {
      key: 'about-section',
      title: 'In short',
      description: 'The quick intro on the home page.',
      href: `/#${anchors.about}`,
      onSelect: toSection(anchors.about, '/'),
    },
  ];

  const resumeLinkProps = { target: '_blank', rel: 'noreferrer' };

  const contactButton = (
    <a href={`#${anchors.contact}`} className={styles.contact} onClick={toSection(anchors.contact)}>
      <span className={styles.contactLabel}>Contact me</span>
    </a>
  );

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-scrolled={pastHero || undefined}
      data-floating={scroll.floating || menuOpen || undefined}
      data-menu-open={menuOpen || undefined}
    >
      <div className={styles.bar}>
        <span className={styles.barBg} aria-hidden="true" />

        <Link to="/" className={styles.home} aria-label={`${site.name} – home`}>
          <Logo name={site.name} />
        </Link>

        <div className={styles.end}>
          <nav className={styles.nav} aria-label="Main">
            <ul className={styles.links}>
              {SHOW_DROPDOWNS ? (
                <>
                  <li>
                    <NavDropdown label="Projects" items={projectsMenu} active={active === 'projects'} />
                  </li>
                  <li>
                    <NavDropdown label="About" items={aboutMenu} active={active === 'about'} />
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a
                      href={`/#${anchors.projects}`}
                      className={styles.label}
                      data-active={active === 'projects' || undefined}
                      onClick={toSection(anchors.projects, '/')}
                    >
                      Projects
                    </a>
                  </li>
                  <li>
                    <a
                      href={`/#${anchors.about}`}
                      className={styles.label}
                      data-active={active === 'about' || undefined}
                      onClick={toSection(anchors.about, '/')}
                    >
                      About
                    </a>
                  </li>
                </>
              )}
              <li>
                <a href={site.resumeUrl} className={styles.label} {...resumeLinkProps}>
                  Resume
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
            {contactButton}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <nav id={menuId} className={styles.mobileMenu} aria-label="Main menu" data-open={menuOpen || undefined}>
          <ul className={styles.mobileList}>
            <li className={styles.mobileEntry}>
              <a
                href={`/#${anchors.projects}`}
                className={styles.mobileLabel}
                aria-current={active === 'projects' ? 'true' : undefined}
                onClick={toSection(anchors.projects, '/')}
              >
                Projects
              </a>
              {SHOW_DROPDOWNS && (
                <ul className={styles.mobileSub}>
                  {projectItems.map((item) => (
                    <li key={item.key}>
                      <NavItem item={item} className={styles.mobileItem} onNavigate={() => setMenuOpen(false)} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li className={styles.mobileEntry}>
              {SHOW_DROPDOWNS ? (
                <Link
                  to="/about"
                  className={styles.mobileLabel}
                  aria-current={pathname === '/about' ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </Link>
              ) : (
                <a
                  href={`/#${anchors.about}`}
                  className={styles.mobileLabel}
                  aria-current={active === 'about' ? 'true' : undefined}
                  onClick={toSection(anchors.about, '/')}
                >
                  About
                </a>
              )}
            </li>
            <li className={styles.mobileEntry}>
              <a href={site.resumeUrl} className={styles.mobileLabel} {...resumeLinkProps}>
                Resume
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
