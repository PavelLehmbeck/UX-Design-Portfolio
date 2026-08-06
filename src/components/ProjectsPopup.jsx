import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { useTransition } from './TransitionProvider'
import { useIsMobile } from '../hooks/useIsMobile'

const easeHouse = [0.76, 0, 0.24, 1]

export default function ProjectsPopup({ isOpen, onClose }) {
  const { navigateTo } = useTransition()
  const [hoveredSlug, setHoveredSlug] = useState(null)
  const hoveredProject = projects.find(p => p.slug === hoveredSlug)
  const isMobile = useIsMobile()
  const activeSlug = isMobile ? null : hoveredSlug

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: easeHouse }}
          style={{ ...styles.overlay, ...(isMobile ? styles.overlayMobile : null) }}
        >
          <button type="button" aria-label="Close" onClick={onClose} style={{ ...styles.close, ...(isMobile ? styles.closeMobile : null) }}>&times;</button>
          <div style={{ ...styles.content, ...(isMobile ? styles.contentMobile : null) }}>
            {!isMobile && (
              <div style={styles.imagePane}>
                <AnimatePresence>
                  {hoveredProject?.image && (
                    <motion.img
                      key={hoveredProject.slug}
                      src={hoveredProject.image}
                      alt=""
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: easeHouse }}
                      style={styles.image}
                    />
                  )}
                </AnimatePresence>
              </div>
            )}
            <div style={{ ...styles.listPane, ...(isMobile ? styles.listPaneMobile : null) }}>
              {projects.filter(project => !project.disabled).map(project => {
                const isActive = activeSlug === project.slug
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onFocus={() => setHoveredSlug(project.slug)}
                    onBlur={() => setHoveredSlug(null)}
                    onClick={() => { onClose(); navigateTo(`/project/${project.slug}`) }}
                    animate={{
                      backgroundColor: isActive ? '#111' : 'rgba(0,0,0,0)',
                      color: isActive ? '#fff' : '#111',
                    }}
                    transition={{ duration: 0.3, ease: easeHouse }}
                    style={{ ...styles.item, ...(isMobile ? styles.itemMobile : null) }}
                  >
                    {project.name}
                  </motion.button>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: '#fff',
    zIndex: 200,
    display: 'flex',
  },
  overlayMobile: {
    overflowY: 'auto',
  },
  close: {
    position: 'absolute',
    top: '24px',
    right: '64px',
    background: 'none',
    border: 'none',
    fontFamily: 'inherit',
    fontSize: '2rem',
    lineHeight: 1,
    color: '#111',
    cursor: 'pointer',
    padding: '8px',
  },
  closeMobile: {
    top: '12px',
    right: '16px',
  },
  content: {
    width: '100%',
    height: '100%',
    maxWidth: '1150px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    padding: '0 64px',
  },
  contentMobile: {
    height: 'auto',
    minHeight: '100%',
    padding: '80px 24px 40px',
  },
  imagePane: {
    position: 'relative',
    flex: 1,
    height: '100%',
    background: '#fff',
  },
  image: {
    position: 'absolute',
    inset: 0,
    margin: 'auto',
    width: '320px',
    height: '320px',
    objectFit: 'cover',
  },
  listPane: {
    flex: '0 0 480px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: '4px',
  },
  listPaneMobile: {
    flex: '1 1 auto',
    width: '100%',
    alignItems: 'stretch',
  },
  item: {
    border: 'none',
    padding: '16px 24px',
    fontFamily: "'Bebas Neue', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
    letterSpacing: '0.02em',
    textAlign: 'right',
    cursor: 'pointer',
    width: '100%',
  },
  itemMobile: {
    textAlign: 'left',
    padding: '14px 16px',
    fontSize: 'clamp(1.25rem, 6vw, 1.75rem)',
  },
}
