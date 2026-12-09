/*
 * Site-wide content. Home page copy is taken from the Figma frame "Home/V3" (node 217:2913).
 * Images live in public/images/home (exported from Figma at 2x).
 */

export const site = {
  name: 'Saffra Lendemar',
  title: 'Saffra Lendemar – UX/UI Designer',
  resumeUrl: 'https://drive.google.com/file/d/1mbzLNJ6GFMBL2Nwx_b0zSY0_V2uLxFOZ/view?usp=sharing',
  linkedInUrl: 'https://www.linkedin.com/in/saffra-lendemar',
  email: 'Saffra.lendemar@zoho.com',
  phone: '+46 767 91 11 49',
};

/** Section anchors used by the navigation. */
export const anchors = {
  projects: 'projects',
  about: 'about',
  contact: 'contact',
};

/** section/hero */
export const homeHero = {
  headline: { lead: 'UX/Product Designer', rest: 'focused on designing for simplicity.' },
  body: 'Experience in mental health and accessibility. Driven to make a real impact for those who need it the most.',
  cta: 'View projects',
  status: 'Open for work',
  portrait: { src: '/images/home/portrait.webp', alt: 'Portrait of Saffra Lendemar, smiling', width: 332, height: 329 },
};

/** section/about */
export const about = {
  title: 'About',
  lead: "I'm a product and UX/UI designer with a creative technologist edge. Focused on health and wellbeing, and on making a meaningful difference in people's lives through design.",
  stats: [
    { value: '2 yrs', label: 'Product / UX/UI Design' },
    { value: '2 yrs', label: 'Web design' },
    { value: '5.5 yrs', label: 'In startups' },
  ],
  tools: [
    {
      title: 'Design',
      items: [
        { name: 'Figma', logo: 'figma' },
        { name: 'Miro', logo: 'miro' },
        { name: 'Affinity', logo: 'affinity' },
        { name: 'Illustrator', logo: 'illustrator' },
        { name: 'WordPress', logo: 'wordpress' },
      ],
    },
    {
      title: 'Frontend',
      items: [
        { name: 'HTML', logo: 'html' },
        { name: 'CSS', logo: 'css' },
        { name: 'GitHub', logo: 'github' },
        { name: 'Vercel', logo: 'vercel' },
      ],
    },
    {
      title: 'AI tools',
      items: [
        { name: 'Claude', logo: 'claude' },
        { name: 'Lovable', logo: 'lovable' },
        { name: 'Midjourney', logo: 'midjourney' },
      ],
    },
  ],
};

/** section/outside-work */
export const outsideWork = {
  title: 'Outside of work',
  body: "I feel very happy when I explore, with a camper or a backpack. Like the road trip through Europe in an old van, or the time I volunteered as a UX designer in Colombia. Most of the time, though, I'm living a quieter life at home in Malmö, windsurfing in summer and dancing salsa in winter.",
  photos: [
    { src: '/images/home/photo-1.webp', alt: 'Saffra sitting in the open door of a blue camper van parked on the grass' },
    { src: '/images/home/photo-2.webp', alt: 'A windsurfer leaning into the wind on grey, choppy water' },
    { src: '/images/home/photo-3.webp', alt: 'Saffra with a large backpack in front of a colourful bus in Colombia' },
  ],
};

/** section/experience — `roleNote` is the lighter run after the role, e.g. "(volunteer)". */
export const experience = [
  {
    role: 'Product Designer',
    org: 'Ommej',
    dates: '2024 – present',
    description:
      'End-to-end design of a child-facing app and an admin platform for social services. Focus on lower cognitive load and WCAG.',
  },
  {
    role: 'UX Designer',
    roleNote: '(volunteer)',
    org: 'MATT Movilidad, Medellín',
    dates: 'Feb – Mar 2026',
    description: 'UX audit and redesign of a key flow on a platform for finding accessible places.',
  },
  {
    role: 'Web Designer',
    org: 'Freelance',
    dates: '2023 – 2025',
    description: 'Built and maintained client websites in WordPress and Squarespace.',
  },
  {
    role: 'Exhibitions & product',
    org: 'Awake Boards',
    dates: '2017 – 2020',
    description: 'Exhibitions, customer experience and assembly at a hardware startup, from concept to launch.',
  },
];

export const education = [
  { role: 'UX Upskill Program', org: 'Hyper Island', dates: 'Ongoing' },
  { role: 'Introduction to e-Health', org: 'Lund University', dates: '2026' },
  { role: 'Introduction to CAD', org: 'University of Skövde', dates: '2025' },
  { role: 'BSc Interaction Design', org: 'Linnaeus University', dates: '2023 – 2025' },
];

/** card/thesis — `url` is still missing; without it the "Thesis" link is not rendered. */
export const thesis = {
  tag: 'Bachelor thesis 2025',
  title: 'How accessible can a no-code website be?',
  body: "We tested Framer templates against WCAG 2.1. Out of the box they weren't accessible, but fixing what the tool allowed cut failed checks from 50% to 14%.",
  linkLabel: 'Thesis',
  url: null,
};

/** section/contact */
export const contact = {
  headline: ['Great conversations', 'start with a', 'Swedish fika'],
  body: 'Let me tell you more about what I can do for your team over a cup of coffee. Let’s chat!',
};

export const footer = {
  contactLabel: 'Contact me',
  cta: 'Keep in touch',
};
