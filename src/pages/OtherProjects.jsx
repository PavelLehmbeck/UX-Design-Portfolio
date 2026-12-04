import Slideshow from '../components/Slideshow'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import { minorProjects as sections } from '../data/minorProjects'

const project = projects.find(p => p.slug === 'other-projects')

export default function OtherProjects() {
  return (
    <ProjectLayout
      project={project}
      intro="A few smaller projects that didn't need a full case study of their own, but are still worth showing."
      showHero={false}
      showToggle={false}
      showWipBanner={false}
      processContent={
        <div style={styles.sections}>
          {sections.map((section, i) => (
            <section key={section.title} style={styles.section}>
              <span style={styles.sectionNumber}>{String(i + 1).padStart(2, '0')}</span>
              <h2 style={styles.sectionTitle}>{section.title}</h2>
              {section.websiteUrl && (
                <a
                  href={section.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.websiteLink}
                >
                  Link to website ↗
                </a>
              )}
              <p style={styles.sectionText}>{section.body}</p>
              {section.images ? (
                <Slideshow images={section.images} />
              ) : (
                <div style={styles.imagePlaceholder}>Image placeholder</div>
              )}
            </section>
          ))}
        </div>
      }
    />
  )
}

const styles = {
  sections: {
    display: 'flex',
    flexDirection: 'column',
    gap: '72px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionNumber: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
    marginBottom: '-12px',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#fff',
  },
  sectionText: {
    fontSize: '1.05rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  websiteLink: {
    display: 'inline-flex',
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    border: '1px solid #fff',
    borderRadius: '100px',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    textDecoration: 'none',
  },
  imagePlaceholder: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '320px',
    borderRadius: 0,
    border: '1px dashed rgba(255,255,255,0.3)',
    background: 'rgba(255,255,255,0.04)',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.9rem',
    letterSpacing: '0.05em',
  },
}
