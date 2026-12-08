import { motion } from 'framer-motion'

// Speech-bubble label that sits above and to the right of the mouse cursor.
export default function CursorBubble({ x, y, label }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      style={{ ...styles.bubble, left: x, top: y }}
    >
      {label}
      <span style={styles.tail} />
    </motion.div>
  )
}

const styles = {
  bubble: {
    position: 'fixed',
    zIndex: 1000,
    pointerEvents: 'none',
    marginLeft: '16px',
    marginTop: '-46px',
    transformOrigin: 'bottom left',
    background: 'var(--b-bg)',
    color: 'var(--b-ink)',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-ink)',
    boxShadow: 'var(--b-shadow)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.04em',
    padding: '6px 12px',
    borderRadius: '14px',
    whiteSpace: 'nowrap',
  },
  tail: {
    position: 'absolute',
    left: '10px',
    bottom: '-5px',
    width: '9px',
    height: '9px',
    background: 'var(--b-bg)',
    borderRight: '1px solid var(--b-ink)',
    borderBottom: '1px solid var(--b-ink)',
    transform: 'rotate(45deg)',
  },
}
