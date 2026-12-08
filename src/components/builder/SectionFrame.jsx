import { forwardRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import BubbleTarget from '../bubble/BubbleTarget'

const easeHouse = [0.76, 0, 0.24, 1]

function Typewriter({ text, delay = 0 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let id
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount(c => {
          if (c >= text.length) { clearInterval(id); return c }
          return c + 1
        })
      }, 35)
    }, delay * 1000)
    return () => { clearTimeout(start); clearInterval(id) }
  }, [text, delay])

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      {count < text.length && <span aria-hidden="true" style={styles.caret}>▌</span>}
    </span>
  )
}

const SectionFrame = forwardRef(function SectionFrame(
  { heading, onRemove, delay = 0, children },
  ref,
) {
  return (
    <motion.section
      ref={ref}
      layout
      // Ends with a negative inset so hover frames and shadows near the edges aren't clipped.
      initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }}
      animate={{ clipPath: 'inset(-20% -20% -20% -20%)', opacity: 1 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.3 } }}
      transition={{
        clipPath: { duration: 0.9, ease: easeHouse, delay },
        layout: { duration: 0.45, ease: easeHouse },
      }}
      style={styles.frame}
      className="builder-section"
    >
      {/* Print head sweeping down the section as it appears */}
      <motion.div
        aria-hidden="true"
        className="builder-hide-print"
        initial={{ top: '0%', opacity: 1 }}
        animate={{ top: '100%', opacity: 0 }}
        transition={{ duration: 0.9, ease: easeHouse, delay, opacity: { delay: delay + 0.75, duration: 0.2 } }}
        style={styles.printHead}
      />

      <header style={styles.header}>
        <h2 style={styles.heading}>
          <span aria-hidden="true" style={styles.slashes}>//</span>
          <Typewriter text={heading} delay={delay} />
        </h2>
        <BubbleTarget
          bubble="Remove"
          type="button"
          className="builder-hide-print"
          aria-label={`Remove ${heading}`}
          onClick={onRemove}
          style={styles.iconButton}
        >
          ✕
        </BubbleTarget>
      </header>

      {children}
    </motion.section>
  )
})

export default SectionFrame

const styles = {
  frame: {
    position: 'relative',
    padding: '36px 0 40px',
    borderTop: '1px dashed var(--b-line)',
    scrollMarginTop: '220px',
  },
  printHead: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '3px',
    background: '#2ecc71',
    boxShadow: '0 0 16px 2px rgba(46, 204, 113, 0.6)',
    pointerEvents: 'none',
    zIndex: 2,
  },
  header: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '24px',
  },
  heading: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--b-muted)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    minHeight: '1.2em',
  },
  // `//` marks labels across the builder (green slashes, grey text).
  slashes: {
    color: '#2ecc71',
    marginRight: '0.6em',
  },
  caret: {
    color: '#2ecc71',
    marginLeft: '2px',
  },
  iconButton: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-line-strong)',
    background: 'transparent',
    color: 'var(--b-ink)',
    fontSize: '0.85rem',
    cursor: 'pointer',
    lineHeight: 1,
  },
}
