import cookiesImg from '../assets/cookies.png'
import trustableImg from '../assets/trustable.jpg'
import designflowsImg from '../assets/designflows.png'
import minorProjectsImg from '../assets/Case images/Minor Projects/Netikett/Net1.png'

export const projects = [
  {
    id: 1,
    slug: 'cookie-thesis',
    number: '01',
    name: 'Cookie Thesis',
    title: 'Do you also hate cookies?',
    description: 'How do we give the users their control back of their personal data?',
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
    slug: 'minor-projects',
    number: '04',
    name: 'Minor Projects',
    title: 'A few smaller things worth a look',
    description: '',
    tags: [],
    color: '#efe8e0',
    image: minorProjectsImg,
    featured: true,
  },
]
