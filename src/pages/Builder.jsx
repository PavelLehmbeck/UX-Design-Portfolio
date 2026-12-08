import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTransition } from '../components/TransitionProvider'
import { useIsMobile } from '../hooks/useIsMobile'
import CategoryPicker from '../components/builder/CategoryPicker'
import SectionFrame from '../components/builder/SectionFrame'
import BubbleTarget from '../components/bubble/BubbleTarget'
import ExternalLinkConfirm from '../components/builder/ExternalLinkConfirm'
import { categoryById } from '../data/builderCategories'
import './Builder.css'

// URL format: /build?s=personal,projects,contact
function parseSections(param) {
  if (!param) return []
  // Ignore any old ":short"/":full" suffixes from earlier shared links.
  const ids = param.split(',').map(part => part.split(':')[0])
  return [...new Set(ids)].filter(id => categoryById[id]).map(id => ({ id }))
}

const serialize = sections => sections.map(s => s.id).join(',')

export default function Builder() {
  const { navigateTo } = useTransition()
  const isMobile = useIsMobile()
  const [searchParams, setSearchParams] = useSearchParams()
  // Sections restored from a shared link print one after another on first load.
  const [sections, setSections] = useState(() =>
    parseSections(searchParams.get('s')).map((s, i) => ({ ...s, delay: 0.3 + i * 0.35 })),
  )
  const [lastAdded, setLastAdded] = useState(null)
  const [copied, setCopied] = useState(false)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const sectionRefs = useRef({})

  // Theme lives on <html> so the colour variables in Builder.css also reach the
  // hover bubbles, which are portalled to <body>.
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
    return () => { delete root.dataset.theme }
  }, [theme])

  // Keep the URL in sync so a built version can be shared.
  useEffect(() => {
    setSearchParams(sections.length ? { s: serialize(sections) } : {}, { replace: true })
  }, [sections, setSearchParams])

  // Bring a freshly added section into view as it prints.
  useEffect(() => {
    if (!lastAdded) return
    const t = setTimeout(() => {
      sectionRefs.current[lastAdded.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return () => clearTimeout(t)
  }, [lastAdded])

  const removeSection = id => setSections(prev => prev.filter(s => s.id !== id))

  const toggle = id => {
    if (sections.some(s => s.id === id)) {
      removeSection(id)
    } else {
      setSections(prev => [...prev, { id }])
      setLastAdded({ id, at: Date.now() })
    }
  }

  const applyPreset = ids => {
    setLastAdded(null)
    setSections(ids.map((id, i) => ({ id, delay: i * 0.25 })))
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable: the URL in the address bar is still shareable.
    }
  }

  return (
    <motion.main
      className="builder-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.25, 0, 0, 1] }}
      style={styles.main}
    >
      <div className="builder-inner" style={{ ...styles.page, ...(isMobile ? styles.pageMobile : null) }}>
        <div className="builder-hide-print" style={styles.actions}>
          <BubbleTarget bubble="Open" lift={false} type="button" onClick={() => navigateTo('/old')} style={styles.back}>Old portfolio</BubbleTarget>
          <div style={styles.actionGroup}>
            {sections.length > 0 && (
              <>
                <BubbleTarget bubble="Share this version" type="button" onClick={copyLink} style={styles.outline}>
                  {copied ? 'Link copied ✓' : 'Copy link'}
                </BubbleTarget>
                <BubbleTarget bubble="Download" type="button" onClick={() => window.print()} style={styles.outline}>Save PDF</BubbleTarget>
              </>
            )}
            <BubbleTarget
              bubble={theme === 'dark' ? 'Lights on' : 'Lights off'}
              type="button"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
              style={styles.outline}
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </BubbleTarget>
            <BubbleTarget bubble="Open" type="button" onClick={() => navigateTo('/cv')} style={styles.outline}>View CV</BubbleTarget>
          </div>
        </div>

        <header className="builder-hide-print" style={{ ...styles.intro, ...(isMobile ? styles.introMobile : null) }}>
          <h1 style={styles.title}>
            Portfolio by<br />
            <span style={styles.titleSlashes}>//</span> Pavel Lehmbeck
          </h1>
          <p style={styles.lede}>
            Pick, Read, Print. Decide yourself.
          </p>
        </header>

        <CategoryPicker
          selectedIds={sections.map(s => s.id)}
          onToggle={toggle}
          onPreset={applyPreset}
          onClear={() => setSections([])}
          isMobile={isMobile}
        />

        <div className="builder-paper" style={styles.paper}>
          {sections.length === 0 && (
            <p style={styles.empty}>
              Portfolio categories will show up here<span className="builder-blink" style={styles.emptyCursor}>▌</span>
            </p>
          )}

          <AnimatePresence mode="popLayout">
            {sections.map(s => {
              const { heading, Component } = categoryById[s.id]
              return (
                <SectionFrame
                  key={s.id}
                  ref={el => { sectionRefs.current[s.id] = el }}
                  heading={heading}
                  delay={s.delay ?? 0}
                  onRemove={() => removeSection(s.id)}
                >
                  <Component />
                </SectionFrame>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
      <ExternalLinkConfirm />
    </motion.main>
  )
}

const styles = {
  main: {
    background: 'var(--b-bg)',
    color: 'var(--b-ink)',
    transition: 'background-color 0.3s ease, color 0.3s ease',
  },
  page: {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '48px 64px 120px',
    // Extra room at the bottom so the last section can be scrolled up to the middle of the screen.
    paddingBottom: '60vh',
  },
  pageMobile: {
    padding: '24px 16px 80px',
    paddingBottom: '50vh',
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    minHeight: '40px',
  },
  actionGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: '8px',
  },
  back: {
    background: 'none',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'var(--b-ink)',
    cursor: 'pointer',
    padding: 0,
    letterSpacing: '0.02em',
  },
  outline: {
    background: 'transparent',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-ink)',
    color: 'var(--b-ink)',
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '10px 18px',
    borderRadius: '100px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  intro: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '34vh',
    padding: '48px 0 4px',
  },
  introMobile: {
    minHeight: '26vh',
    padding: '32px 0 4px',
  },
  title: {
    fontSize: 'clamp(3rem, 9vw, 6.5rem)',
    fontWeight: 400,
    color: 'var(--b-ink)',
    marginBottom: '16px',
  },
  titleSlashes: {
    color: '#2ecc71',
  },
  lede: {
    fontSize: '1.05rem',
    lineHeight: 1.6,
    color: 'var(--b-muted)',
    maxWidth: '560px',
  },
  paper: {
    paddingTop: '16px',
  },
  empty: {
    padding: '48px 0',
    textAlign: 'center',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    fontSize: '0.95rem',
    color: 'var(--b-faint)',
  },
  emptyCursor: {
    color: '#2ecc71',
    marginLeft: '4px',
  },
}
