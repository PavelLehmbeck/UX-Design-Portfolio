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
              and workers live on the Moon. In order to make quick advancements in their
              exploration and work, the Moonwalkers have assistance robots they call Hexabots.
              They are capable of doing a lot of things, <span style={styles.underline}>though not specified exactly what.</span> A 
              big part of design that also was one of the criterias the judges look for, 
              was creativity in finding solutions. 
              
            </p>
            <p style={styles.sectionText}>
              Designflows required 2 types of deliverables.
            </p>
            <blockquote style={styles.quote}>
              <span style={styles.quoteLabel}>DELIVERABLE 1</span>
              <p style={styles.quoteText}>3x app images of finished, high quality designs.</p>
            </blockquote>
            <blockquote style={styles.quote}>
              <span style={styles.quoteLabel}>DELIVERABLE 2</span>
              <p style={styles.quoteText}>A wireflow of the user journey that captures the logic, usability and functionality</p>
            </blockquote>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>02</span>
            <h2 style={styles.sectionTitle}>Their criterias</h2>
            <p style={styles.sectionText}>
              Placeholder — a short intro about what the judges were scoring entries on.
            </p>
            <h3 style={styles.subheading}>Usability (50%)</h3>
            <p style={styles.sectionText}>
              Placeholder — a paragraph describing this criteria in more detail.
            </p>
            <h3 style={styles.subheading}>Comprehensiveness (25%)</h3>
            <p style={styles.sectionText}>
              Placeholder — a paragraph describing this criteria in more detail.
            </p>
            <h3 style={styles.subheading}>Creativity (25%)</h3>
            <p style={styles.sectionText}>
              Placeholder — a paragraph describing this criteria in more detail.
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
  underline: {
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
  },
  quote: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    margin: '8px 0',
    padding: '8px 0 8px 28px',
    borderLeft: '3px solid rgba(255,255,255,0.3)',
  },
  quoteLabel: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
  },
  quoteText: {
    fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
    fontWeight: 600,
    lineHeight: 1.4,
    color: '#fff',
  },
  subheading: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#fff',
  },
}
