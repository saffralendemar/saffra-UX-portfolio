import { lazy } from 'react';

/** Ommej — project metadata (card + routing). The case study body lives in CaseStudy.jsx. */
const ommej = {
  slug: 'ommej',
  title: 'Ommej',
  path: '/projects/ommej',
  status: 'published',
  description: 'Helping children be heard before problems become big and expensive.',
  card: {
    summary: 'Helping children be heard before problems become big and expensive.',
    tags: ['Product Designer', 'Social Service'],
    tagTone: { background: '#b0b6f7', color: 'var(--color-button-dark)' },
    cta: 'Case study',
    buttonColor: '#4951a3',
    gradient:
      'linear-gradient(107.09deg, rgb(94, 101, 175) 0.565%, rgb(174, 178, 225) 31.639%, rgb(158, 164, 226) 77.055%, rgb(122, 130, 207) 100%)',
    textColor: 'var(--color-ink)',
    image: {
      src: '/images/home/mockup-ommej.webp',
      alt: 'The Ommej admin platform in a browser next to the child app’s welcome screen on a phone',
      width: 612,
      height: 459,
      /** Where the devices sit inside the image; the rest is drop shadow. */
      devices: { left: 23, top: 23, right: 163, bottom: 165 },
    },
  },
  CaseStudy: lazy(() => import('./CaseStudy')),
};

export default ommej;
