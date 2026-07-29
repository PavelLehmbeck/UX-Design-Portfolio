import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import cookiesUI1 from '../assets/Case images/Cookies/cookies UI.png'
import cookiesUI2 from '../assets/Case images/Cookies/cookies UI 2.png'
import cookiesUI3 from '../assets/Case images/Cookies/cookies UI 3.png'

const project = projects.find(p => p.slug === 'cookie-thesis')

const collageImages = [cookiesUI1, cookiesUI2, cookiesUI3]

// Placeholder findings — swap in the real numbers/wording from the test sessions.
const testResults = [
  { stat: '5/6', label: 'expressed the time aspect of the prototype to be positive compared to traditional cookie popups' },
  { stat: '3/6', label: 'expressed overwhelmingly positive experience with the prototype compared to cookie-popups' },
  { stat: '4/6', label: 'Said the amount of consent questions were good or reasonable' },
  { stat: '4/6', label: 'Saw the customize feature as positive in their experience with the prototype' },
  { stat: '2/6', label: 'Expressed that the prototype had too many options to answer' },
  { stat: '2/6', label: 'Mentioned the language and/or terminology to be difficult to understand' },
  { stat: '3/6', label: 'Were unsure about the navigation of the prototye' },
]

function ResultContent() {
  const [lightboxSrc, setLightboxSrc] = useState(null)

  return (
    <div style={styles.result}>
      <p style={styles.description}>{project.description}</p>

      <div style={styles.collage}>
        {collageImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            style={styles.collageImage}
            onClick={() => setLightboxSrc(src)}
          />
        ))}
      </div>

      <div>
        <h2 style={styles.sectionTitle}>What people thought</h2>
        <div style={styles.statsGrid}>
          {testResults.map((result, i) => {
            const emphasis =
              i < 2 ? styles.statCardPositive
              : i >= testResults.length - 2 ? styles.statCardNegative
              : null
            return (
              <div key={i} style={{ ...styles.statCard, ...emphasis }}>
                <span style={styles.statNumber}>{result.stat}</span>
                <span style={styles.statLabel}>{result.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={styles.lightboxOverlay}
            onClick={() => setLightboxSrc(null)}
          >
            <motion.img
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
              src={lightboxSrc}
              alt=""
              style={styles.lightboxImage}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              style={styles.lightboxClose}
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function CookieThesis() {
  return (
    <ProjectLayout
      project={project}
      showHero={false}
      intro="
      Data cookies has always been a pete peeve of mine. Surely there are better ways
      to design pop-ups than what you encounter every single day? Turns out, maybe the best design is to get rid of them. Sort of.
      Let me explain..."
      resultContent={<ResultContent />}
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
  result: {
    display: 'flex',
    flexDirection: 'column',
    gap: '48px',
  },
  description: {
    fontSize: '1.15rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.8,
  },
  collage: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
  },
  collageImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    objectPosition: 'top',
    border: '1px solid rgba(255,255,255,0.12)',
    cursor: 'zoom-in',
  },
  lightboxOverlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.85)',
    cursor: 'zoom-out',
  },
  lightboxImage: {
    maxWidth: '90vw',
    maxHeight: '90vh',
    borderRadius: '10px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    cursor: 'default',
  },
  lightboxClose: {
    position: 'fixed',
    top: '24px',
    right: '32px',
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    fontSize: '1.1rem',
    cursor: 'pointer',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginTop: '20px',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
  },
  statCardPositive: {
    border: '1px solid rgba(134,239,172,0.5)',
  },
  statCardNegative: {
    border: '1px solid rgba(252,165,165,0.5)',
  },
  statNumber: {
    fontSize: '1.75rem',
    fontWeight: 700,
    color: '#fff',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 1.5,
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
