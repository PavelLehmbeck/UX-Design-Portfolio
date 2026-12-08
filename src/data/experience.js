import { links } from './links'

// `description` is plain text (used by the CV). `richDescription` is optional and
// may contain links, using the same piece format as aboutMe; the builder prefers it.
export const experience = [
  {
    role: 'Design Lead',
    company: 'MDU Solar Team',
    dates: 'August 2025 — December 2026',
    description:
      'As Design Lead, together with Adrian Borges, I was accountable for decisions regarding every graphic design aspect of the team. The work spanned design systems, websites, video editing, apparel, brochures, roll-ups and more.',
    richDescription: [
      'As Design Lead, together with ',
      { link: 'Adrian Borges', href: links.adrian },
      ', I was accountable for decisions regarding every graphic design aspect of the team. The work spanned design systems, websites, video editing, apparel, brochures, roll-ups and more.',
    ],
  },
  {
    role: 'Design Intern',
    company: 'Savant Media',
    dates: '2025 · 10 weeks',
    description: 'Ten-week design internship supporting client and product work.',
  },
  {
    role: 'UX Designer',
    company: 'Teamworx Nordic AB · Freelance',
    dates: '2022 — 2023',
    description: 'Freelance UX design across research, wireframing, and prototyping.',
  },
  {
    role: 'Design Intern',
    company: 'Brick Technologies',
    dates: '2021 · 6 months',
    description: 'Six-month design internship focused on product design fundamentals.',
  },
  {
    role: 'Shift Manager',
    company: 'Max Burgers',
    dates: '2018 — 2020, 2022 — 2024',
    description: 'Led shifts and coordinated teams in a fast-paced service environment.',
  },
]
