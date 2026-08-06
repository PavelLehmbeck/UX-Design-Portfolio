import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { useTransition } from './TransitionProvider'
import { useIsMobile } from '../hooks/useIsMobile'

const placeholderColors = ['#3a3a3a', '#4d4d4d', '#606060', '#737373']
const easeHouse = [0.76, 0, 0.24, 1]

export default function Work() {
  const { navigateTo } = useTransition()
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const featuredProjects = projects.filter(p => p.featured)
  const isMobile = useIsMobile()

  if (isMobile) {
    return (
      <motion.section
        id="work"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={styles.sectionMobile}
      >
        <div style={styles.columnMobile}>
          {featuredProjects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              aria-label={project.disabled ? `${project.name} — coming soon` : `${project.name} — read case study`}
              aria-disabled={project.disabled || undefined}
              onClick={() => { if (!project.disabled) navigateTo(`/project/${project.slug}`) }}
              style={{
                ...styles.panelMobile,
                background: placeholderColors[i],
                ...(project.disabled ? styles.panelDisabled : null),
              }}
            >
              {project.image && (
                <img src={project.image} alt="" style={styles.image} />
              )}
              <div style={styles.scrimMobile} />
              <div style={styles.contentMobile}>
                <span style={styles.number}>{project.number}</span>
                <h2 style={styles.title}>{project.title}</h2>
                <p style={styles.description}>{project.description}</p>
                <div style={styles.tags}>
                  {project.tags.map(tag => (
                    <span key={tag} style={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span style={styles.clickToRead}>{project.disabled ? 'Coming soon' : <>&rarr; Tap to read</>}</span>
              </div>
            </button>
          ))}
        </div>
      </motion.section>
    )
  }

  return (
    <motion.section
      id="work"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={styles.section}
    >
      <div style={styles.row}>
        {featuredProjects.map((project, i) => {
          const isActive = hoveredIndex === i

          return (
            <motion.button
              key={project.id}
              type="button"
              aria-label={project.disabled ? `${project.name} — coming soon` : `${project.name} — click to read`}
              aria-disabled={project.disabled || undefined}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => { if (isActive && !project.disabled) navigateTo(`/project/${project.slug}`) }}
              animate={{ flexGrow: isActive ? 4 : 1 }}
              transition={{ duration: 0.6, ease: easeHouse }}
              style={{
                ...styles.panel,
                background: placeholderColors[i],
                cursor: isActive && !project.disabled ? 'pointer' : 'default',
              }}
            >
              {project.image && (
                <motion.img
                  src={project.image}
                  alt=""
                  animate={{ filter: isActive ? 'grayscale(0)' : 'grayscale(1)' }}
                  transition={{ duration: 0.4, ease: easeHouse }}
                  style={styles.image}
                />
              )}
              <motion.div
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.4, ease: easeHouse }}
                style={styles.scrim}
              />
              <motion.div
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 24 }}
                transition={{ duration: 0.4, ease: easeHouse, delay: isActive ? 0.15 : 0 }}
                style={styles.content}
              >
                <span style={styles.number}>{project.number}</span>
                <h2 style={styles.title}>{project.title}</h2>
                <p style={styles.description}>{project.description}</p>
                <div style={styles.tags}>
                  {project.tags.map(tag => (
                    <span key={tag} style={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span style={styles.clickToRead}>{project.disabled ? 'Coming soon' : <>&rarr; Click to read</>}</span>
              </motion.div>
            </motion.button>
          )
        })}
      </div>
    </motion.section>
  )
}

const styles = {
  section: {
    height: '100vh',
    position: 'relative',
    zIndex: 1,
    overflow: 'hidden',
  },
  sectionMobile: {
    position: 'relative',
    zIndex: 1,
    padding: '32px 16px',
    background: '#000',
  },
  row: {
    display: 'flex',
    height: '100%',
    width: '100%',
  },
  columnMobile: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  panelMobile: {
    position: 'relative',
    height: '70vh',
    minHeight: '420px',
    width: '100%',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
    border: 'none',
    borderRadius: '16px',
    padding: 0,
    margin: 0,
    textAlign: 'left',
    font: 'inherit',
    cursor: 'pointer',
  },
  panelDisabled: {
    cursor: 'default',
  },
  panel: {
    position: 'relative',
    flexBasis: 0,
    flexShrink: 1,
    minWidth: 0,
    height: '100%',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
    border: 'none',
    padding: 0,
    margin: 0,
    textAlign: 'left',
    font: 'inherit',
  },
  image: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    pointerEvents: 'none',
  },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '520px',
    background: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },
  content: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '0 48px 56px',
    width: '420px',
    flexShrink: 0,
  },
  scrimMobile: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '70%',
    background: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },
  contentMobile: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '0 20px 24px',
    width: '100%',
  },
  number: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: 'rgba(255,255,255,0.6)',
  },
  title: {
    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
    fontWeight: 700,
    color: '#fff',
  },
  description: {
    fontSize: '0.95rem',
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 1.6,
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
    color: 'rgba(255,255,255,0.85)',
  },
  clickToRead: {
    fontSize: '0.7rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.65)',
    marginTop: '4px',
  },
}
