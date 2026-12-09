import { lazy } from 'react';

/** CookieMonster — project metadata (card + routing). The case study body lives in CaseStudy.jsx. */
const cookiemonster = {
  slug: 'cookiemonster',
  title: 'CookieMonster',
  path: '/projects/cookiemonster',
  status: 'published',
  description: 'Say goodbye to annoying cookie pop-ups and reclaim your privacy.',
  card: {
    summary: 'Say goodbye to annoying cookie pop-ups and reclaim your privacy.',
    tags: ['UX Student Project', 'Data Protection'],
    tagTone: { background: '#b7d5ff', color: 'var(--color-button-dark)' },
    cta: 'Case study',
    buttonColor: '#3576c4',
    gradient:
      'linear-gradient(-72.34deg, rgb(103, 159, 226) 0%, rgb(153, 200, 255) 39.609%, rgb(153, 200, 255) 64.13%, rgb(115, 170, 235) 98.083%)',
    textColor: 'var(--color-ink)',
    image: {
      src: '/images/home/mockup-cookiemonster.webp',
      alt: 'The CookieMonster welcome dialog over a shopping website in a browser window',
      width: 611,
      height: 459,
      /** Where the devices sit inside the image; the rest is drop shadow. */
      devices: { left: 22, top: 23, right: 216, bottom: 185 },
    },
  },
  CaseStudy: lazy(() => import('./CaseStudy')),
};

export default cookiemonster;
