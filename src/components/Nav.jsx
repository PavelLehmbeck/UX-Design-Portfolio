import { motion } from 'framer-motion'
import { useIsMobile } from '../hooks/useIsMobile'

export default function Nav({ onProjectsClick, onLogoClick, color }) {
  const isMobile = useIsMobile()

  return (
    <motion.nav
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      style={{ ...styles.nav, ...(isMobile ? styles.navMobile : null) }}
    >
      <motion.button type="button" onClick={onLogoClick} style={{ ...styles.linkButton, ...styles.logo, ...(isMobile ? styles.logoMobile : null), color }}>Pavel Lehmbeck</motion.button>
      <div style={{ ...styles.links, ...(isMobile ? styles.linksMobile : null) }}>
        <motion.button type="button" onClick={onProjectsClick} style={{ ...styles.linkButton, ...(isMobile ? styles.linkMobile : null), color }}>Projects</motion.button>
        <motion.a href="#about" style={{ ...styles.link, ...(isMobile ? styles.linkMobile : null), color }}>About</motion.a>
        <motion.a href="#beyond" style={{ ...styles.link, ...(isMobile ? styles.linkMobile : null), color }}>Beyond</motion.a>
        <motion.a href="#contact" style={{ ...styles.link, ...(isMobile ? styles.linkMobile : null), color }}>Contact</motion.a>
      </div>
    </motion.nav>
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
  linksMobile: {
    gap: '14px',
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
  linkMobile: {
    fontSize: '0.7rem',
  },
}
