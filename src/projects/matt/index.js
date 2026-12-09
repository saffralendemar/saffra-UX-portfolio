import { lazy } from 'react';

/**
 * MATT Movilidad — the original export only contains this project card (marked "Coming"),
 * so the route renders a "coming soon" page built from the same card content.
 */
const matt = {
  slug: 'matt',
  title: 'MATT Movilidad',
  path: '/projects/matt',
  status: 'coming-soon',
  description: 'Redesigned a critical flow for an accessibility platform in Colombia.',
  card: {
    summary: 'Redesigned a critical flow for an accessibility platform in Colombia.',
    tags: ['UX Designer', 'Assistive Tech'],
    tagTone: { background: 'var(--color-ink-soft)', color: 'var(--color-bg-muted)' },
    cta: 'Coming soon',
    buttonColor: '#2c2929',
    gradient: 'linear-gradient(-68.7deg, rgb(75, 75, 75) 0%, rgb(85, 85, 85) 37%, rgb(54, 53, 53) 100%)',
    textColor: 'var(--color-ink-inverse)',
    image: {
      src: '/images/home/mockup-matt.webp',
      alt: 'Three MATT Movilidad screens: a map of accessible places in Medellín, a wheelchair-user question and a contributor sign-up',
      width: 419,
      height: 283,
      /** Where the devices sit inside the image; the rest is drop shadow. */
      devices: { left: 28, top: 28, right: 28, bottom: 28 },
    },
  },
  CaseStudy: lazy(() => import('./CaseStudy')),
};

export default matt;
