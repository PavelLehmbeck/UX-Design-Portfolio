import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTransition } from '../components/TransitionProvider'
import { useIsMobile } from '../hooks/useIsMobile'
import { projects } from '../data/projects'

export default function ProjectLayout({ project, intro, resultContent, processContent, showHero = true, heroImage, showWipBanner = true, showToggle = true }) {
  const { navigateTo } = useTransition()
  const [view, setView] = useState('process')
  const pageRef = useRef(null)
  const isMobile = useIsMobile()
  const moreProjects = projects.filter(p => p.slug !== project.slug && !p.disabled)

  return (
    <motion.main
      ref={pageRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.25, 0, 0, 1] }}
      style={{ ...styles.page, ...(isMobile ? styles.pageMobile : null) }}
    >
      <button onClick={() => navigateTo('/')} style={{ ...styles.back, ...(isMobile ? styles.backMobile : null) }}>← Back</button>

      <div style={styles.header}>
        <span style={styles.number}>{project.number}</span>
        <h1 style={styles.title}>{project.name}</h1>
        <div style={styles.tags}>
          {project.tags.map(tag => (
            <span key={tag} style={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>

      <p style={styles.intro}>{intro}</p>

      <div style={styles.divider} />

      {showToggle && (
        <div style={styles.switchRow}>
          <div style={styles.switch}>
            <button
              type="button"
              onClick={() => setView('process')}
              style={{ ...styles.switchOption, ...(view === 'process' ? styles.switchOptionActive : {}) }}
            >
              Process
            </button>
            <button
              type="button"
              onClick={() => setView('result')}
              style={{ ...styles.switchOption, ...(view === 'result' ? styles.switchOptionActive : {}) }}
            >
              Result
            </button>
          </div>
        </div>
      )}

      {showHero && (
        heroImage
          ? <img src={heroImage} alt="" style={{ ...styles.hero, objectFit: 'cover' }} />
          : <div style={{ ...styles.hero, background: project.color }} />
      )}

      <div style={styles.body}>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 0, 0, 1] }}
          >
            {view === 'result' ? resultContent : (
              <>
                {showWipBanner && (
                  <div style={styles.warning}>
                    <span style={styles.warningIcon}>⚠</span>
                    <div>
                      <h2 style={styles.warningTitle}>CAUTION! WORK IN PROGRESS</h2>
                      <p style={styles.warningText}>
                        Alright, listen up! This site&apos;s still under construction — don&apos;t go treating
                        anything below this line like it&apos;s finished. Margins are eyeballed, not measured
                        yet, so don&apos;t come crying to me about alignment. Images are placeholders, structure&apos;s
                        still getting framed, and the copy&apos;s stand-in text until somebody sits down and
                        writes it for real. Keep your hard hat on, step around the loose panels, and don&apos;t
                        quote me on any of it till I say it&apos;s signed off.
                      </p>
                    </div>
                  </div>
                )}
                {processContent}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {moreProjects.length > 0 && (
        <div style={styles.moreProjects}>
          <h2 style={styles.moreProjectsTitle}>More Projects</h2>
          <div style={styles.moreProjectsGrid}>
            {moreProjects.map(p => (
              <button
                key={p.slug}
                type="button"
                onClick={() => navigateTo(`/project/${p.slug}`)}
                style={styles.moreProjectCard}
              >
                {p.image && <img src={p.image} alt="" style={styles.moreProjectImage} />}
                <div style={styles.moreProjectContent}>
                  <h3 style={styles.moreProjectName}>{p.name}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={styles.footerActions}>
        <button type="button" onClick={() => navigateTo('/')} style={styles.footerButton}>
          Go back
        </button>
        <button
          type="button"
          onClick={() => pageRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
          style={styles.footerButton}
        >
          Back to top
        </button>
      </div>
    </motion.main>
  )
}

const styles = {
  page: {
    height: '100vh',
    overflowY: 'auto',
    padding: '48px 80px 120px',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  pageMobile: {
    padding: '24px 20px 80px',
  },
  back: {
    background: 'none',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#fff',
    cursor: 'pointer',
    padding: 0,
    marginBottom: '64px',
    letterSpacing: '0.02em',
  },
  backMobile: {
    marginBottom: '32px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '48px',
  },
  number: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
  },
  title: {
    fontSize: 'clamp(3rem, 6vw, 5rem)',
    fontWeight: 700,
    lineHeight: 1.05,
    color: '#fff',
  },
  tags: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  tag: {
    fontSize: '0.75rem',
    padding: '6px 14px',
    background: 'rgba(255,255,255,0.12)',
    borderRadius: '100px',
    color: '#fff',
  },
  intro: {
    width: '100%',
    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
    fontWeight: 500,
    lineHeight: 1.4,
    color: '#fff',
    marginBottom: '40px',
  },
  divider: {
    width: '100%',
    height: '1px',
    background: 'rgba(255,255,255,0.15)',
    marginBottom: '32px',
  },
  switchRow: {
    position: 'sticky',
    top: 0,
    zIndex: 20,
    display: 'flex',
    justifyContent: 'center',
    padding: '16px 0',
    marginBottom: '16px',
  },
  switch: {
    display: 'inline-flex',
    padding: '4px',
    background: '#181818',
    borderRadius: '100px',
    gap: '4px',
  },
  switchOption: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '10px 24px',
    borderRadius: '100px',
    fontSize: '0.85rem',
    fontWeight: 600,
    letterSpacing: '0.02em',
    color: '#999',
    transition: 'color 0.2s ease',
  },
  switchOptionActive: {
    background: '#fff',
    color: '#111',
  },
  hero: {
    width: '100%',
    height: '55vh',
    borderRadius: '12px',
    marginBottom: '64px',
  },
  body: {
    maxWidth: '640px',
    margin: '16px auto 0',
  },
  warning: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    padding: '20px',
    marginBottom: '40px',
    background: 'rgba(250,204,21,0.08)',
    border: '1px solid rgba(250,204,21,0.35)',
    borderRadius: 0,
  },
  warningIcon: {
    fontSize: '1.5rem',
    lineHeight: 1,
    color: '#facc15',
  },
  warningTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: '#facc15',
    marginBottom: '8px',
  },
  warningText: {
    fontSize: '0.95rem',
    color: '#fff',
    lineHeight: 1.7,
  },
  moreProjects: {
    marginTop: '96px',
  },
  moreProjectsTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#fff',
    marginBottom: '24px',
    textAlign: 'left',
  },
  moreProjectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
  },
  moreProjectCard: {
    display: 'flex',
    flexDirection: 'column',
    background: 'none',
    border: '1px solid rgba(255,255,255,0.15)',
    padding: 0,
    overflow: 'hidden',
    cursor: 'pointer',
    textAlign: 'left',
    font: 'inherit',
    color: '#fff',
  },
  moreProjectImage: {
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    display: 'block',
  },
  moreProjectContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '16px',
  },
  moreProjectName: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#fff',
  },
  footerActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '64px',
  },
  footerButton: {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff',
    fontWeight: 600,
    fontSize: '0.9rem',
    letterSpacing: '0.02em',
    padding: '14px 28px',
    borderRadius: '100px',
    cursor: 'pointer',
  },
}
