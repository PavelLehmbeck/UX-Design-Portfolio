import { motion } from 'framer-motion'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTransition } from './TransitionProvider'

export default function Contact() {
  const isMobile = useIsMobile()
  const { navigateTo } = useTransition()

  return (
    <section id="contact" style={{ ...styles.section, ...(isMobile ? styles.sectionMobile : null) }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={styles.heading}>Let's talk</h2>
        <p style={styles.sub}>
          Open to work. Open for projects. Open for a coffee.
        </p>
        <motion.a
          href="mailto:lehmbeck.pavel@icloud.com"
          style={styles.email}
        >
          lehmbeck.pavel@icloud.com
        </motion.a>
        <button type="button" onClick={() => navigateTo('/build')} style={styles.build}>
          Only interested in some of it? Build your own version of this portfolio →
        </button>
      </motion.div>
    </section>
  )
}

const styles = {
  section: {
    minHeight: '60vh',
    position: 'relative',
    zIndex: 1,
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '40px 64px 80px',
  },
  sectionMobile: {
    padding: '24px 24px 64px',
  },
  heading: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: '16px',
    color: '#111',
  },
  sub: {
    fontSize: '1.1rem',
    color: '#555',
    marginBottom: '32px',
    maxWidth: '480px',
    lineHeight: 1.6,
  },
  email: {
    display: 'block',
    fontSize: '1.3rem',
    fontWeight: 600,
    color: '#111',
    textDecoration: 'none',
  },
  build: {
    marginTop: '40px',
    background: 'transparent',
    border: '1px solid #111',
    borderRadius: '100px',
    padding: '10px 20px',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#111',
    cursor: 'pointer',
    textAlign: 'left',
  },
}