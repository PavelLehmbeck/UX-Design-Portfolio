import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'

const project = projects.find(p => p.slug === 'cookie-thesis')

export default function CookieThesis() {
  return (
    <ProjectLayout
      project={project}
      showHero={false}
      intro="
      Data cookies has always been a pete peeve of mine. Surely there are better ways
      to design pop-ups than what you encounter every single day? Turns out, maybe the best design is to get rid of them. Sort of.
      Let me explain..."
      resultContent={<p style={styles.description}>{project.description}</p>}
      processContent={
        <div style={styles.sections}>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>01</span>
            <h2 style={styles.sectionTitle}>What are cookies, anyway?</h2>
            <p style={styles.sectionText}>
              Placeholder paragraph explaining what cookies are in plain terms,
              setting up the context before diving into the research.
            </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>02</span>
            <h2 style={styles.sectionTitle}>The problem</h2>
            <p style={styles.sectionText}>
              Placeholder paragraph describing the problem with cookie consent
              and tracking that made this thesis worth pursuing.
            </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>03</span>
            <h2 style={styles.sectionTitle}>What do people think?</h2>
            <p style={styles.sectionText}>
              Placeholder paragraph summarizing user research findings and the
              common attitudes people have toward cookies today.
            </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>04</span>
            <h2 style={styles.sectionTitle}>What could be the solution?</h2>
            <p style={styles.sectionText}>
              Placeholder paragraph outlining the direction proposed to address
              the problem, leading into the final result.
            </p>
          </section>
        </div>
      }
    />
  )
}

const styles = {
  description: {
    fontSize: '1.15rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.8,
  },
  sections: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  sectionNumber: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
    marginBottom: '8px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '12px',
  },
  sectionText: {
    fontSize: '1.05rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.8,
  },
}
