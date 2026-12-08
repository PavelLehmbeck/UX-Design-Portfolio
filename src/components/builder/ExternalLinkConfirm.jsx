import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

const easeHouse = [0.76, 0, 0.24, 1]

function externalUrl(anchor) {
  if (!anchor || anchor.hasAttribute('data-no-confirm')) return null
  try {
    const url = new URL(anchor.href, window.location.href)
    if (!/^https?:$/.test(url.protocol) || url.host === window.location.host) return null
    return url
  } catch {
    return null
  }
}

// While mounted, plain clicks on links to other websites open a confirmation
// dialog naming the destination, instead of leaving straight away.
// Add data-no-confirm to a link to skip it.
export default function ExternalLinkConfirm() {
  const [pending, setPending] = useState(null)
  const continueRef = useRef(null)

  useEffect(() => {
    const onClick = e => {
      // Let modified clicks (new tab, new window) through: the visitor chose that deliberately.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const url = externalUrl(e.target.closest('a[href]'))
      if (!url) return
      e.preventDefault()
      e.stopPropagation()
      setPending(url)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    if (!pending) return
    continueRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') setPending(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pending])

  const proceed = () => {
    window.open(pending.href, '_blank', 'noopener,noreferrer')
    setPending(null)
  }

  const site = pending?.hostname.replace(/^www\./, '')

  return createPortal(
    <AnimatePresence>
      {pending && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setPending(null)}
          style={styles.backdrop}
          className="builder-hide-print"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: easeHouse }}
            onClick={e => e.stopPropagation()}
            style={styles.dialog}
          >
            <p style={styles.label}>
              <span aria-hidden="true" style={styles.slashes}>//</span>Leaving the portfolio
            </p>
            <h2 id="leave-title" style={styles.title}>
              This link takes you to <span style={styles.site}>{site}</span>
            </h2>
            <p style={styles.url}>{pending.href}</p>
            <div style={styles.actions}>
              <button type="button" onClick={() => setPending(null)} style={styles.stay}>Stay here</button>
              <button ref={continueRef} type="button" onClick={proceed} style={styles.go}>
                Continue to {site} ↗
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

const styles = {
  backdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.45)',
    backdropFilter: 'blur(3px)',
  },
  dialog: {
    width: '100%',
    maxWidth: '460px',
    background: 'var(--b-bg)',
    color: 'var(--b-ink)',
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderColor: '#2ecc71',
    borderRadius: '16px',
    boxShadow: 'var(--b-shadow)',
    padding: '28px 28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  label: {
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    fontSize: '0.78rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--b-muted)',
  },
  slashes: {
    color: '#2ecc71',
    marginRight: '0.6em',
  },
  title: {
    fontSize: '1.3rem',
    fontWeight: 600,
    lineHeight: 1.35,
  },
  site: {
    color: 'var(--b-accent-text)',
  },
  url: {
    fontSize: '0.8rem',
    color: 'var(--b-faint)',
    wordBreak: 'break-all',
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: '8px',
    marginTop: '8px',
  },
  stay: {
    background: 'transparent',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-ink)',
    color: 'var(--b-ink)',
    fontFamily: 'inherit',
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '10px 18px',
    borderRadius: '100px',
    cursor: 'pointer',
  },
  go: {
    background: '#2ecc71',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2ecc71',
    color: '#000',
    fontFamily: 'inherit',
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '10px 18px',
    borderRadius: '100px',
    cursor: 'pointer',
  },
}
