import { SKILL_ICONS } from './skillIcons'

export const imgSet = (name, widths) => ({
  src: `/img/${name}-${widths[widths.length - 1]}.webp`,
  srcSet: widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', '),
})

const imgSetJpg = (name, widths) => ({
  src: `/img/${name}-${widths[widths.length - 1]}.jpg`,
  srcSet: widths.map((w) => `/img/${name}-${w}.jpg ${w}w`).join(', '),
})

export const SKILLS = [
  {
    key: 'build',
    title: 'Web development',
    desc: 'Building websites and web apps, from the page people see to the logic running behind it.',
    tools: [
      ['HTML', SKILL_ICONS.html],
      ['CSS', SKILL_ICONS.css],
      ['JavaScript', SKILL_ICONS.javascript],
      ['React', SKILL_ICONS.react],
      ['Vite', SKILL_ICONS.vite],
      ['Tailwind', SKILL_ICONS.tailwind],
    ],
  },
  {
    key: 'data',
    title: 'Programming & CS',
    desc: 'Academic coursework and personal projects in C, Python, and core computer science fundamentals.',
    tools: [
      ['C', SKILL_ICONS.c],
      ['Python', SKILL_ICONS.python],
    ],
  },
  {
    key: 'tools',
    title: 'Tools & platforms',
    desc: 'The tools I use day to day for version control, deployment and development.',
    tools: [
      ['Git', SKILL_ICONS.git],
      ['GitHub', SKILL_ICONS.github],
      ['Vite', SKILL_ICONS.vite],
      ['Vercel', SKILL_ICONS.vercel],
      ['Supabase', SKILL_ICONS.supabase],
    ],
  },
]

export const PROJECTS = [
  {
    name: 'Academia Digital Notice Board',
    desc: 'A digital notice board for Academia International College, built with React and Vite. Students and staff can view announcements in real time.',
    type: 'React',
    year: '2026',
    kind: 'build',
    path: '/project/notice_board',
    img: imgSetJpg('noticeboard', [640, 1200]),
    imgAlt: 'Academia Digital Notice Board interface',
    url: 'https://noticeboard-blush.vercel.app',
  },
  {
    name: 'Personal Portfolio Website',
    desc: 'The portfolio site you are looking at right now — built with React and Vite to showcase my work and skills.',
    type: 'React',
    year: '2026',
    kind: 'build',
    img: imgSet('portfolio-preview', [640, 1200]),
    imgAlt: 'Illustrated preview of Pratiksha Bhusal’s personal portfolio',
  },
  {
    name: 'C Programming Coursework',
    desc: 'A collection of beginner-level C programming exercises completed as part of my BSc CSIT coursework.',
    type: 'C',
    year: '2026',
    kind: 'build',
    path: '/project/c_coursework',
    img: imgSet('c-coursework', [640, 1200]),
    imgAlt: 'Illustrated C programming coursework code preview',
  },
]

export const ACHIEVEMENTS = [
  {
    key: 'noticeboard',
    kicker: 'Project milestone',
    place: 'Deployed',
    badge: 'Deployed',
    event: 'Academia Notice Board',
    desc: 'Built and deployed a real-time digital notice board for Academia International College. Students and staff can view the latest announcements in one place, built with React and Vite and hosted on Vercel.',
    facts: [
      { label: 'Stack', value: 'React · Vite · Vercel' },
      { label: 'Year', value: '2026' },
      { label: 'Role', value: 'Solo developer' },
    ],
    tags: ['React', 'Vite', 'Vercel', 'Web App'],
    link: '/project/notice_board',
    images: [
      {
        name: 'pratiksha-achievement',
        ext: 'jpg',
        alt: 'Academia Digital Notice Board — live on Vercel',
      },
    ],
  },
]

export const CONTACTS = [
  { label: 'GitHub', value: 'github.com/pratikshabhusal', href: 'https://github.com/pratikshabhusal' },
]

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const stagger = (i) => ({ '--i': i })
