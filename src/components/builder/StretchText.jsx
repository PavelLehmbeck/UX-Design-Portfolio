import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHoverBubble } from '../../hooks/useHoverBubble'

// Renders "stretch text": paragraphs where some phrases can be clicked to insert
// more text right after them. The underline alone signals that a phrase expands. Inserted text can contain further expandable phrases.
// Data shape: see aboutMe in src/data/personal.js.

function Pieces({ pieces }) {
  // Expanded text opens as its own block, so punctuation right after a phrase
  // ("workshops." / "Design, but") stays with the phrase instead of starting the next line.
  const items = []
  let carry = ''
  pieces.forEach((piece, i) => {
    if (typeof piece === 'string') {
      // Keep the space after the punctuation: needed when the phrase is closed, and
      // the browser collapses it on its own when the expansion block is open.
      const text = carry ? piece.slice(carry.length) : piece
      carry = ''
      if (text) items.push(<span key={i}>{text}</span>)
      return
    }
    if (piece.link) {
      items.push(<InlineLink key={i} text={piece.link} href={piece.href} />)
      return
    }
    const next = pieces[i + 1]
    const trailing = typeof next === 'string' ? (next.match(/^[,.;:!?]+/)?.[0] ?? '') : ''
    carry = trailing
    items.push(<InlineExpand key={i} label={piece.label} trailing={trailing} more={piece.more} />)
  })
  return items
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

// The data is written to read inline (", where…", " (a BSc…)"). Shown as its own
// block, that leading punctuation looks odd, so trim it and capitalise the first letter.
function asBlock(pieces) {
  const out = [...pieces]
  const first = out[0]
  if (typeof first === 'string') {
    const bracketed = /^\s*\(/.test(first)
    const trimmed = first.replace(/^[\s,.;:(—–-]+/, '')
    out[0] = trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
    const lastIndex = out.length - 1
    if (bracketed && typeof out[lastIndex] === 'string') {
      out[lastIndex] = out[lastIndex].replace(/\)\s*$/, '')
    }
  }
  return out.filter(piece => piece !== '')
}

function InlineExpand({ label, trailing = '', more }) {
  const [open, setOpen] = useState(false)
  const [hovering, setHovering] = useState(false)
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
        onPointerEnter={e => e.pointerType === 'mouse' && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        style={{
          ...styles.trigger,
          ...(open ? styles.triggerOpen : null),
          ...(hovering || keyboardFocus ? styles.triggerHover : null),
        }}
      >
        {label}
      </span>
      {trailing}
      <AnimatePresence initial={false}>
        {open && (
          // Opens on its own lines below the word; the sentence continues after it.
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            style={styles.moreWrap}
          >
            <span style={styles.more}>
              <Pieces pieces={asBlock(more)} />
            </span>
          </motion.span>
        )}
      </AnimatePresence>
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
  moreWrap: {
    display: 'block',
    overflow: 'hidden',
  },
  more: {
    display: 'block',
    margin: '14px 0 18px',
    paddingLeft: '18px',
    borderLeft: '2px solid #2ecc71',
    // rem (not em) so nested expansions stay the same size instead of shrinking each level.
    fontSize: '0.95rem',
    color: 'var(--b-soft)',
  },
  link: {
    color: 'inherit',
    textDecorationLine: 'underline',
    textDecorationColor: '#2ecc71',
    textDecorationThickness: '2px',
    textUnderlineOffset: '4px',
  },
}
