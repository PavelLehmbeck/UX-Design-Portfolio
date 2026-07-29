import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import designflowsIntroImg from '../assets/Case images/Designflows/Designflows intro.png'

const project = projects.find(p => p.slug === 'designflows')

export default function Designflows() {
  return (
    <ProjectLayout
      project={project}
      intro="For 4 days straight, the biggest design hotshots (and then me of course), compete to make the best design to a given context. Even though i did not win, I'm still proud of my process and result."
      heroImage={designflowsIntroImg}
      resultContent={<p style={styles.description}>{project.description}</p>}
      processContent={
        <div style={styles.sections}>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>01</span>
            <h2 style={styles.sectionTitle}>Challenge: Make an App for... Hexabots?</h2>
            <p style={styles.sectionText}>
              If you don't know what Hexabots are, don't worry! Neither did I. 
            </p>
            <p style={styles.sectionText}>
              The Design brief started with taking you to the future where researchers
              and workers live on the Moon. 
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
    color: '#fff',
    lineHeight: 1.8,
  },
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
}
