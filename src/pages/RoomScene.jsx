import { useState, useEffect } from 'react'
import Spline from '@splinetool/react-spline'
import { motion, AnimatePresence } from 'framer-motion'
import { useTransition } from '../components/TransitionProvider'

// Paste your published Spline scene URL here once it's ready
// (Spline editor → top-right "Export" → "Public URL" → copy the .splinecode link)
const SCENE_URL = ''

// Each `splineName` must exactly match the object's name in the Spline outliner.
const objects = [
  {
    key: 'stickyNote',
    splineName: 'StickyNote',
    label: 'Sticky note',
    title: 'My process',
    body: 'Placeholder — a short note about how I approach a project: research, sketch, test, repeat.',
    linkTo: null,
  },
  {
    key: 'cookies',
    splineName: 'CookiePlate',
    label: 'Plate of cookies',
    title: 'Cookie Thesis',
    body: 'Placeholder — short blurb about the cookie research project, with a link through to the full case study.',
    linkTo: '/project/cookie-thesis',
  },
  {
    key: 'diploma',
    splineName: 'Diploma',
    label: 'Diploma',
    title: 'BSc Interaction Design',
    body: 'Placeholder — Mälardalens University, 2026. A short line about what the degree covered.',
    linkTo: null,
  },
  {
    key: 'trophy',
    splineName: 'Trophy',
    label: 'Trophy',
    title: 'Best Pitch of the Year',
    body: 'Placeholder — Idélab, 2024. A "good effort" for a competition entry.',
    linkTo: null,
  },
]

export default function RoomScene() {
  const [active, setActive] = useState(null)
  const [hovered, setHovered] = useState(null)
  const { navigateTo } = useTransition()
  const activeObject = objects.find(o => o.key === active) || null

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleMouseDown = e => {
    const obj = objects.find(o => o.splineName === e.target.name)
    if (obj) setActive(obj.key)
  }

  const handleMouseHover = e => {
    const obj = objects.find(o => o.splineName === e.target.name)
    setHovered(obj ? obj.key : null)
  }

  return (
    <div style={styles.page}>
      {SCENE_URL ? (
        <Spline
          scene={SCENE_URL}
          onSplineMouseDown={handleMouseDown}
          onSplineMouseHover={handleMouseHover}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <div style={styles.placeholder}>
          <h2 style={styles.placeholderTitle}>No Spline scene linked yet</h2>
          <p style={styles.placeholderBody}>
            Build your room at spline.design, name each interactive object to match
            the <code>splineName</code> values in RoomScene.jsx (StickyNote, CookiePlate,
            Diploma, Trophy), then export → Public URL and paste it into{' '}
            <code>SCENE_URL</code> at the top of this file.
          </p>
        </div>
      )}

      {hovered && (
        <div style={styles.hoverBadge}>{objects.find(o => o.key === hovered)?.label}</div>
      )}

      <AnimatePresence>
        {activeObject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.overlay}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              style={styles.card}
              onClick={e => e.stopPropagation()}
            >
              <h2 style={styles.cardTitle}>{activeObject.title}</h2>
              <p style={styles.cardBody}>{activeObject.body}</p>
              <div style={styles.cardActions}>
                {activeObject.linkTo && (
                  <button style={styles.readMore} onClick={() => navigateTo(activeObject.linkTo)}>
                    Read more →
                  </button>
                )}
                <button style={styles.close} onClick={() => setActive(null)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const styles = {
  page: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    background: '#000',
    overflow: 'hidden',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '0 24px',
  },
  placeholderTitle: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: '2.5rem',
    color: '#fff',
    marginBottom: '16px',
  },
  placeholderBody: {
    fontSize: '1rem',
    color: '#999',
    lineHeight: 1.7,
    maxWidth: '520px',
  },
  hoverBadge: {
    position: 'absolute',
    bottom: '32px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '0.8rem',
    color: '#fff',
    background: 'rgba(0,0,0,0.6)',
    padding: '6px 14px',
    borderRadius: '100px',
    pointerEvents: 'none',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 300,
  },
  card: {
    width: 'min(90vw, 420px)',
    background: '#111',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '12px',
    padding: '32px',
  },
  cardTitle: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: '2rem',
    color: '#fff',
    marginBottom: '12px',
  },
  cardBody: {
    fontSize: '1rem',
    color: '#ccc',
    lineHeight: 1.6,
    marginBottom: '24px',
  },
  cardActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readMore: {
    background: 'none',
    border: 'none',
    color: '#2ecc71',
    fontWeight: 600,
    cursor: 'pointer',
    padding: 0,
  },
  close: {
    background: 'none',
    border: '1px solid #555',
    color: '#fff',
    borderRadius: '6px',
    padding: '6px 14px',
    cursor: 'pointer',
  },
}
