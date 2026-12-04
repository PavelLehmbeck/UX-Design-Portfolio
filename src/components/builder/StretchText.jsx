import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHoverBubble } from '../../hooks/useHoverBubble'

// Renders "stretch text": paragraphs where some phrases can be clicked to insert
// more text right after them. Inserted text can contain further expandable phrases.
// Data shape: see aboutStory in src/data/personal.js.

function Pieces({ pieces }) {
  return pieces.map((piece, i) => {
    if (typeof piece === 'string') return <span key={i}>{piece}</span>
    if (piece.link) return <InlineLink key={i} text={piece.link} href={piece.href} />
    return <InlineExpand key={i} label={piece.label} more={piece.more} />
  })
}

function InlineLink({ text, href }) {
  const [handlers, bubble] = useHoverBubble(href ? 'New tab' : 'Coming soon')
  return (
    <>
      <a
        href={href || '#'}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        onClick={href ? undefined : e => e.preventDefault()}
        {...handlers}
        style={styles.link}
      >
        {text}{href ? ' ↗' : ''}
      </a>
      {bubble}
    </>
  )
}

function InlineExpand({ label, more }) {
  const [open, setOpen] = useState(false)
  const [handlers, bubble, hovering] = useHoverBubble(open ? 'Collapse' : 'Expand')
  const [keyboardFocus, setKeyboardFocus] = useState(false)

  const toggle = () => setOpen(o => !o)

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggle()
          }
        }}
        onFocus={e => setKeyboardFocus(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => setKeyboardFocus(false)}
        {...handlers}
        style={{
          ...styles.trigger,
          ...(open ? styles.triggerOpen : null),
          ...(hovering || keyboardFocus ? styles.triggerHover : null),
        }}
      >
        {label}
      </span>
      <AnimatePresence initial={false}>
        {open && (
          <motion.span
            initial={{ opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.35 }}
            style={styles.more}
          >
            <Pieces pieces={more} />
          </motion.span>
        )}
      </AnimatePresence>
      {bubble}
    </>
  )
}

export default function StretchText({ paragraphs, style }) {
  return (
    <div style={styles.paragraphs}>
      {paragraphs.map((pieces, i) => (
        <p key={i} style={style}>
          <Pieces pieces={pieces} />
        </p>
      ))}
    </div>
  )
}

const styles = {
  paragraphs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  // Black text with a green underline marks a clickable phrase.
  trigger: {
    color: 'inherit',
    cursor: 'pointer',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: '#2ecc71',
    textDecorationThickness: '2px',
    textUnderlineOffset: '4px',
    outline: 'none',
    transition: 'text-decoration-color 0.15s ease',
  },
  // Open phrases get a solid underline.
  triggerOpen: {
    textDecorationStyle: 'solid',
  },
  // Hover feedback stays on the underline only (no frame): solid and a bit thicker.
  triggerHover: {
    textDecorationStyle: 'solid',
    textDecorationThickness: '3px',
  },
  more: {
    color: '#333',
  },
  link: {
    color: 'inherit',
    textDecorationLine: 'underline',
    textDecorationColor: '#2ecc71',
    textDecorationThickness: '2px',
    textUnderlineOffset: '4px',
  },
}
