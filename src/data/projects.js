import cookiesImg from '../assets/cookies.png'
import trustableImg from '../assets/trustable.jpg'
import designflowsImg from '../assets/designflows.png'
import otherProjectsImg from '../assets/Case images/Other Projects/Netikett/Net1.png'

export const projects = [
  {
    id: 1,
    slug: 'cookie-thesis',
    number: '01',
    name: 'Cookie Thesis',
    title: 'Do you also hate cookies?',
    description: 'How do we give the users their control back of their personal data?',
    // Intro paragraph shown on the case study page and in the portfolio builder.
    intro: "Data cookies has always been a pete peeve of mine. Surely there are better ways to design pop-ups than what you encounter every single day? Turns out, maybe the best design is to get rid of them. Sort of. Let me explain...",
    tags: ['UX Research', 'System Design'],
    color: '#f0ede8',
    image: cookiesImg,
    featured: true,
  },
  {
    id: 3,
    slug: 'designflows',
    number: '02',
    name: 'Designflows',
    title: 'What can you design in 4 days?',
    description: '',
    intro: "For 4 days straight, the biggest design hotshots (and then me of course), compete to make the best design to a given context. Even though i did not win, I'm still proud of my process and result.",
    tags: ['UI Design', 'Competition'],
    color: '#ede8f0',
    image: designflowsImg,
    featured: true,
  },
  {
    id: 2,
    slug: 'trustable',
    number: '03',
    name: 'Trustable',
    title: 'Would you feel safer with self-driving cars?',
    description: '',
    tags: ['Prototyping', 'Concept Design'],
    color: '#e8edf0',
    image: trustableImg,
    featured: true,
    disabled: true,
  },
  {
    id: 4,
    slug: 'other-projects',
    number: '04',
    name: 'Other Projects',
    title: 'A few smaller things worth a look',
    description: '',
    tags: [],
    color: '#efe8e0',
    image: otherProjectsImg,
    featured: true,
  },
]
