import { useEffect } from 'react'
import { useTransition } from '../components/TransitionProvider'
import { useIsMobile } from '../hooks/useIsMobile'
import { beyondCategories } from '../data/beyond'
import { projects } from '../data/projects'
import './CV.css'

const SITE_DOMAIN = 'pavellehmbeck.com'
const SITE_URL = `https://${SITE_DOMAIN}`

const diplomas = beyondCategories.find(c => c.title === 'Diplomas').items
const awards = beyondCategories.find(c => c.title === 'Awards').items

const experience = [
  {
    role: 'Design Lead',
    company: 'MDU Solar Team',
    dates: '2025 — Present',
    description: 'Leading design direction across the team’s digital and graphic identity.',
  },
  {
    role: 'Design Intern',
    company: 'Savant Media',
    dates: '2025 · 10 weeks',
    description: 'Ten-week design internship supporting client and product work.',
  },
  {
    role: 'Shift Manager',
    company: 'Max Burgers',
    dates: '2018 — 2020, 2022 — 2024',
    description: 'Led shifts and coordinated teams in a fast-paced service environment.',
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
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Pavel Lehmbeck',
  jobTitle: 'Experience Designer / UX Designer',
  email: 'mailto:lehmbeck.pavel@icloud.com',
  telephone: '+46725088818',
  address: { '@type': 'PostalAddress', addressCountry: 'SE' },
  alumniOf: diplomas.map(d => d.name),
}

export default function CV() {
  const { navigateTo } = useTransition()
  const isMobile = useIsMobile()

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Pavel Lehmbeck - CV'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <main className="cv-page" style={{ ...styles.page, ...(isMobile ? styles.pageMobile : null) }}>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <div className="cv-hide-print" style={styles.actions}>
        <button type="button" onClick={() => navigateTo('/')} style={styles.back}>← Back</button>
        <button type="button" onClick={() => window.print()} style={styles.download}>Download PDF</button>
      </div>

      <header style={styles.header}>
        <h1 style={styles.name}>Pavel Lehmbeck</h1>
        <p style={styles.title}>Experience Designer / UX Designer / Creative</p>
        <div style={styles.contactRow}>
          <span>Sweden · Open everywhere</span>
          <span style={styles.dot}>·</span>
          <a href="mailto:lehmbeck.pavel@icloud.com" style={styles.contactLink}>lehmbeck.pavel@icloud.com</a>
          <span style={styles.dot}>·</span>
          <a href="tel:+46725088818" style={styles.contactLink}>+46 72 508 88 18</a>
          <span style={styles.dot}>·</span>
          <a href={SITE_URL} target="_blank" rel="noopener noreferrer" style={styles.contactLink}>{SITE_DOMAIN}</a>
        </div>
      </header>

      <div style={styles.divider} />

      <section className="cv-section" style={styles.section}>
        <h2 style={styles.sectionTitle}>Experience</h2>
        <div style={styles.entryList}>
          {experience.map(job => (
            <div className="cv-entry" key={`${job.role}-${job.company}`} style={styles.entry}>
              <div style={styles.entryHead}>
                <h3 style={styles.role}>{job.role}</h3>
                <span style={styles.dates}>{job.dates}</span>
              </div>
              <div style={styles.company}>{job.company}</div>
              <p style={styles.entryDesc}>{job.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section" style={styles.section}>
        <h2 style={styles.sectionTitle}>Education</h2>
        <ul style={styles.list}>
          {diplomas.map(item => (
            <li key={item.name} style={styles.listItem}>
              <span style={styles.itemName}>{item.name}</span>
              <span style={styles.itemMeta}>{item.meta}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section" style={styles.section}>
        <h2 style={styles.sectionTitle}>Awards</h2>
        <ul style={styles.list}>
          {awards.map(item => (
            <li key={item.name} style={styles.listItem}>
              <span style={styles.itemName}>{item.name}</span>
              <span style={styles.itemMeta}>{item.meta}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section" style={styles.section}>
        <h2 style={styles.sectionTitle}>Selected Projects</h2>
        <div style={styles.entryList}>
          {projects.map(project => (
            <div className="cv-entry" key={project.slug} style={styles.entry}>
              <div style={styles.entryHead}>
                <h3 style={styles.role}>{project.name}</h3>
                <a
                  href={`${SITE_URL}/project/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.projectLink}
                >
                  {SITE_DOMAIN}/project/{project.slug}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

const styles = {
  page: {
    color: '#fff',
    maxWidth: '900px',
    margin: '0 auto',
    padding: '48px 80px 120px',
  },
  pageMobile: {
    padding: '24px 20px 80px',
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '64px',
  },
  back: {
    background: 'none',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#fff',
    cursor: 'pointer',
    padding: 0,
    letterSpacing: '0.02em',
  },
  download: {
    background: 'transparent',
    border: '1px solid #fff',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '10px 20px',
    borderRadius: '100px',
    cursor: 'pointer',
  },
  header: {
    marginBottom: '40px',
  },
  name: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '8px',
  },
  title: {
    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
    fontWeight: 600,
    color: '#2ecc71',
    marginBottom: '20px',
  },
  contactRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    color: '#aaa',
  },
  dot: {
    color: '#555',
  },
  contactLink: {
    color: '#aaa',
    textDecoration: 'none',
  },
  divider: {
    width: '100%',
    height: '1px',
    background: 'rgba(255,255,255,0.15)',
    marginBottom: '48px',
  },
  section: {
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#888',
    marginBottom: '24px',
  },
  entryList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  entry: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  entryHead: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
  },
  role: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#fff',
  },
  dates: {
    fontSize: '0.85rem',
    color: '#888',
    whiteSpace: 'nowrap',
  },
  company: {
    fontSize: '0.95rem',
    color: '#2ecc71',
    fontWeight: 600,
  },
  entryDesc: {
    fontSize: '0.95rem',
    color: '#ccc',
    lineHeight: 1.6,
  },
  projectLink: {
    fontSize: '0.9rem',
    color: '#2ecc71',
    fontWeight: 600,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    listStyle: 'none',
  },
  listItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  itemName: {
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#fff',
  },
  itemMeta: {
    fontSize: '0.85rem',
    color: '#888',
  },
}
