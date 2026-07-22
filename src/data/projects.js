import cookiesImg from '../assets/cookies.png'
import trustableImg from '../assets/trustable.jpg'
import designflowsImg from '../assets/designflows.png'

export const projects = [
  {
    id: 1,
    slug: 'cookie-thesis',
    number: '01',
    name: 'Cookie Thesis',
    title: 'Do you also hate cookies?',
    description: 'How do we give the users their control back of their personal data?',
    tags: ['Research', 'UI Design'],
    color: '#f0ede8',
    image: cookiesImg,
    featured: true,
  },
  {
    id: 2,
    slug: 'trustable',
    number: '02',
    name: 'Trustable',
    title: 'Would you feel safer with self-driving cars?',
    description: '',
    tags: ['UX Strategy', 'Prototyping'],
    color: '#e8edf0',
    image: trustableImg,
    featured: true,
  },
  {
    id: 3,
    slug: 'designflows',
    number: '03',
    name: 'Designflows',
    title: 'What can you design in 4 days?',
    description: '',
    tags: ['Mobile', 'Design System'],
    color: '#ede8f0',
    image: designflowsImg,
    featured: true,
  },
]
