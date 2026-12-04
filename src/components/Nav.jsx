import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTransition } from './TransitionProvider'

const easeHouse = [0.76, 0, 0.24, 1]

export default function Nav({ onProjectsClick, onLogoClick, color }) {
  const isMobile = useIsMobile()
  const { navigateTo } = useTransition()
  const [menuOpen, setMenuOpen] = useState(false)
  const handleCvClick = () => { setMenuOpen(false); navigateTo('/cv') }
  const handleBuildClick = () => { setMenuOpen(false); navigateTo('/build') }

  const handleLogoClick = () => { setMenuOpen(false); onLogoClick() }
  const handleProjectsClick = () => { setMenuOpen(false); onProjectsClick() }
  const handleLinkClick = () => setMenuOpen(false)

  return (
    <>
      <motion.nav
        initial={{ y: '-100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
        style={{ ...styles.nav, ...(isMobile ? styles.navMobile : null) }}
      >
        <motion.button type="button" onClick={handleLogoClick} style={{ ...styles.linkButton, ...styles.logo, ...(isMobile ? styles.logoMobile : null), color }}>Pavel Lehmbeck</motion.button>
        {isMobile ? (
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
            style={styles.burger}
          >
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} style={{ ...styles.burgerLine, background: color }} />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} style={{ ...styles.burgerLine, background: color }} />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} style={{ ...styles.burgerLine, background: color }} />
          </button>
        ) : (
          <div style={styles.links}>
            <motion.button type="button" onClick={handleProjectsClick} style={{ ...styles.linkButton, color }}>Projects</motion.button>
            <motion.a href="#about" style={{ ...styles.link, color }}>About</motion.a>
            <motion.a href="#beyond" style={{ ...styles.link, color }}>Beyond</motion.a>
            <motion.a href="#contact" style={{ ...styles.link, color }}>Contact</motion.a>
            <motion.button type="button" onClick={handleCvClick} style={{ ...styles.linkButton, color }}>CV</motion.button>
            <motion.button type="button" onClick={handleBuildClick} style={{ ...styles.linkButton, color }}>Build your own</motion.button>
          </div>
        )}
      </motion.nav>

      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeHouse }}
            style={styles.overlay}
          >
            <motion.button
              type="button"
              onClick={handleProjectsClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              style={styles.overlayLink}
            >
              Projects
            </motion.button>
            <motion.a
              href="#about"
              onClick={handleLinkClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              style={styles.overlayLink}
            >
              About
            </motion.a>
            <motion.a
              href="#beyond"
              onClick={handleLinkClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              style={styles.overlayLink}
            >
              Beyond
            </motion.a>
            <motion.a
              href="#contact"
              onClick={handleLinkClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              style={styles.overlayLink}
            >
              Contact
            </motion.a>
            <motion.button
              type="button"
              onClick={handleCvClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              style={styles.overlayLink}
            >
              CV
            </motion.button>
            <motion.button
              type="button"
              onClick={handleBuildClick}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              style={styles.overlayLink}
            >
              Build your own
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 64px',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: 'transparent',
  },
  navMobile: {
    padding: '16px 20px',
  },
  logo: {
    fontWeight: 700,
    fontSize: '1rem',
    textDecoration: 'none',
  },
  logoMobile: {
    fontSize: '0.8rem',
  },
  links: {
    display: 'flex',
    gap: '32px',
  },
  link: {
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '0.9rem',
  },
  linkButton: {
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '0.9rem',
    cursor: 'pointer',
  },
  burger: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '5px',
    width: '32px',
    height: '32px',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    zIndex: 201,
  },
  burgerLine: {
    display: 'block',
    width: '22px',
    height: '2px',
    borderRadius: '2px',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 150,
    background: '#111',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '28px',
  },
  overlayLink: {
    background: 'none',
    border: 'none',
    textDecoration: 'none',
    fontFamily: "'Bebas Neue', sans-serif",
    fontWeight: 700,
    fontSize: '2.25rem',
    letterSpacing: '0.02em',
    color: '#fff',
    cursor: 'pointer',
  },
}
