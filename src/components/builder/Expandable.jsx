import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHoverBubble } from '../../hooks/useHoverBubble'

const easeHouse = [0.76, 0, 0.24, 1]

// The summary itself is the click target. While a mouse hovers it, a small bubble
// follows the cursor (above and to the right) saying what a click will do, and a
// frame outlines exactly what expands (or, when open, what will collapse).
// `hug` (default) shrinks a closed item to its content; pass hug={false} for wide rows.
export default function Expandable({ summary, children, frameInset, hug = true }) {
  const [open, setOpen] = useState(false)
  const [bubbleHandlers, bubble, hovering] = useHoverBubble(open ? 'Collapse' : 'Expand')
  const [keyboardFocus, setKeyboardFocus] = useState(false)

  const toggle = () => setOpen(o => !o)

  const handleClick = e => {
    // Let links and buttons inside the summary do their own thing.
    if (e.target.closest('a, button')) return
    toggle()
  }

  const handleKeyDown = e => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div style={{ ...styles.wrapper, ...(open || !hug ? null : styles.wrapperHug) }}>
      <AnimatePresence>
        {(hovering || keyboardFocus) && (
          <motion.div
            aria-hidden="true"
            className="builder-hide-print"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.18 }}
            style={frameInset ? { ...styles.frame, inset: frameInset } : styles.frame}
          />
        )}
      </AnimatePresence>
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onFocus={e => setKeyboardFocus(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => setKeyboardFocus(false)}
        {...bubbleHandlers}
        style={styles.summary}
      >
        {summary}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="more"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: easeHouse }}
            style={{ overflow: 'hidden' }}
          >
            <div style={styles.content}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {bubble}
    </div>
  )
}

const styles = {
  wrapper: {
    position: 'relative',
    // Own stacking context so the frame can sit behind the content (zIndex -1).
    isolation: 'isolate',
  },
  // Closed items shrink to their content so the frame hugs it; open items use the
  // full width so slideshows and long text have room.
  wrapperHug: {
    width: 'fit-content',
    maxWidth: '100%',
  },
  frame: {
    position: 'absolute',
    inset: '-10px -14px',
    zIndex: -1,
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderColor: '#2ecc71',
    borderRadius: '14px',
    background: 'var(--b-bg)',
    boxShadow: 'var(--b-shadow)',
    pointerEvents: 'none',
  },
  summary: {
    position: 'relative',
    cursor: 'pointer',
    // The frame doubles as the keyboard focus indicator.
    outline: 'none',
  },
  content: {
    paddingTop: '14px',
  },
}
