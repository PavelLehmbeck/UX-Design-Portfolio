import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInternalLink } from '../../hooks/useInternalLink'
import Slideshow from '../Slideshow'
import Expandable from './Expandable'
import StretchText from './StretchText'
import BubbleTarget from '../bubble/BubbleTarget'
import { personal, aboutMe } from '../../data/personal'
import { projects } from '../../data/projects'
import { minorProjects } from '../../data/minorProjects'
import { experience } from '../../data/experience'
import { beyondCategories } from '../../data/beyond'
import { hobbies } from '../../data/hobbies'

// Sections render on white "paper": dark text, and a darker green for text so it stays readable.
const INK = 'var(--b-ink)'
const MUTED = 'var(--b-muted)'
const ACCENT = '#2ecc71'
const ACCENT_TEXT = 'var(--b-accent-text)'

// Shared data uses `·` between parts (CV, old page); the builder shows `/` instead.
const slashed = text => text?.replaceAll(' · ', ' / ')

// `//` marks labels across the builder (green slashes, grey text).
function Label({ children, style }) {
  return (
    <h4 style={style}>
      <span aria-hidden="true" style={styles.slashes}>//</span>
      {children}
    </h4>
  )
}

const byTitle = title => beyondCategories.find(c => c.title === title)?.items ?? []

/* ---------- Shared building blocks ---------- */

// Items with a `description` become expandable; the rest are plain rows.
function ItemList({ items }) {
  return (
    <ul style={styles.list}>
      {items.map(item => {
        const row = (
          <div style={styles.listItem}>
            <span style={styles.itemName}>{item.name}</span>
            {item.meta && <span style={styles.itemMeta}>{slashed(item.meta)}</span>}
          </div>
        )
        return (
          <li key={item.name}>
            {item.description ? (
              <Expandable summary={row}>
                <div style={{ ...styles.paragraphs, maxWidth: '640px' }}>
                  <StretchText
                    paragraphs={[].concat(item.description).map(p => (typeof p === 'string' ? [p] : p))}
                    style={styles.body}
                  />
                </div>
              </Expandable>
            ) : row}
          </li>
        )
      })}
    </ul>
  )
}

function ProjectRow({ project }) {
  const linkTo = useInternalLink()

  return (
    <Expandable
      hug={false}
      summary={
        <article style={styles.projectRow}>
          <div style={{ ...styles.thumbButton, background: project.color }}>
            {project.image && <img src={project.image} alt="" style={styles.thumb} />}
          </div>
          <div style={styles.projectText}>
            <span style={styles.cardNumber}>{project.number}</span>
            <h4 style={styles.cardName}>{project.name}</h4>
            <p style={styles.cardTitle}>{project.title}</p>
            {project.tags.length > 0 && (
              <div style={styles.tags}>
                {project.tags.map(tag => <span key={tag} style={styles.tag}>{tag}</span>)}
              </div>
            )}
          </div>
        </article>
      }
    >
      <div style={styles.stack}>
        {project.intro && <p style={styles.body}>{project.intro}</p>}
        <BubbleTarget as="a" bubble="Open" {...linkTo(`/project/${project.slug}`)} style={styles.pill}>Open case study →</BubbleTarget>
      </div>
    </Expandable>
  )
}

function MinorProject({ project }) {
  return (
    <Expandable
      summary={
        <div style={styles.listItem}>
          <span style={styles.itemName}>{project.title}</span>
          <span style={styles.itemMeta}>{project.summary}</span>
        </div>
      }
    >
      <div style={styles.stack}>
        <p style={styles.body}>{project.body}</p>
        {project.websiteUrl && (
          <BubbleTarget as="a" bubble="New tab" href={project.websiteUrl} target="_blank" rel="noopener noreferrer" style={styles.pill}>
            Visit website ↗
          </BubbleTarget>
        )}
        {project.images && <Slideshow images={project.images} height={340} />}
      </div>
    </Expandable>
  )
}

/* ---------- Sections ---------- */

export function PersonalSection() {
  return (
    <div style={styles.personal}>
      <div style={styles.photoWrapper}>
        <div style={styles.photoCrop}>
          <img src={personal.photo} alt={personal.name} style={styles.photo} />
        </div>
        <div style={styles.photoBorderRight} />
        <div style={styles.photoBorderBottom} />
      </div>
      <div style={styles.personalText}>
        <h3 style={styles.name}>{personal.name}</h3>
        <p style={styles.role}>{personal.title}</p>
        {/* Underlined words expand inline (see aboutMe in data/personal.js). */}
        <StretchText paragraphs={aboutMe} style={styles.body} />
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const linkTo = useInternalLink()
  const caseStudies = projects.filter(p => !p.disabled && p.slug !== 'other-projects')
  const professional = minorProjects.filter(p => p.kind === 'professional' && p.group !== 'brand')
  const brand = minorProjects.filter(p => p.group === 'brand')

  return (
    <div style={styles.stack}>
      <div style={{ ...styles.stack, gap: 32 }}>
        {caseStudies.map(p => <ProjectRow key={p.slug} project={p} />)}
      </div>
      <Label style={styles.subheading}>Brand &amp; identity</Label>
      <div style={{ ...styles.stack, gap: 20 }}>
        {brand.map(p => <MinorProject key={p.title} project={p} />)}
      </div>
      <Label style={styles.subheading}>Smaller professional work</Label>
      <div style={{ ...styles.stack, gap: 20 }}>
        {professional.map(p => <MinorProject key={p.title} project={p} />)}
      </div>
      <BubbleTarget as="a" bubble="Open" {...linkTo('/project/other-projects')} style={styles.pill}>
        See them all →
      </BubbleTarget>
    </div>
  )
}

export function HobbyProjectsSection() {
  const hobbyProjects = minorProjects.filter(p => p.kind === 'hobby')
  return (
    <div style={{ ...styles.stack, gap: 20 }}>
      {hobbyProjects.map(p => <MinorProject key={p.title} project={p} />)}
    </div>
  )
}

export function ExperienceSection() {
  return (
    <div style={styles.stack}>
      <div style={{ ...styles.stack, gap: 20 }}>
        {experience.map(job => (
          <Expandable
            key={`${job.role}-${job.company}`}
            summary={
              <div style={styles.job}>
                <div style={styles.jobHead}>
                  <span style={styles.itemName}>{job.role}</span>
                  <span style={styles.itemMeta}>{slashed(job.dates)}</span>
                </div>
                <span style={styles.company}>{slashed(job.company)}</span>
              </div>
            }
          >
            <StretchText paragraphs={[job.richDescription ?? [job.description]]} style={styles.body} />
          </Expandable>
        ))}
      </div>
      <Label style={styles.subheading}>Side roles</Label>
      <ItemList items={byTitle('Side projects')} />
    </div>
  )
}

export function AwardsSection() {
  return <ItemList items={byTitle('Awards')} />
}

export function EducationSection() {
  return <ItemList items={byTitle('Diplomas')} />
}

const HOBBIES_START = 3

export function HobbiesSection() {
  const [visibleCount, setVisibleCount] = useState(HOBBIES_START)
  const [active, setActive] = useState(null)
  const shown = hobbies.slice(0, visibleCount)
  const activeHobby = hobbies.find(h => h.name === active)

  return (
    <div style={styles.stack}>
      <div style={styles.chips}>
        <AnimatePresence initial={false}>
          {shown.map(h => {
            const isActive = h.name === active
            return (
              <motion.div
                key={h.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <BubbleTarget
                  bubble={isActive ? 'Hide' : 'Tell me'}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(isActive ? null : h.name)}
                  style={{ ...styles.chip, ...(isActive ? styles.chipActive : null) }}
                >
                  {h.name}
                </BubbleTarget>
              </motion.div>
            )
          })}
        </AnimatePresence>
        {visibleCount < hobbies.length && (
          <motion.div layout>
            <BubbleTarget
              bubble="Add another"
              type="button"
              onClick={() => setVisibleCount(c => c + 1)}
              style={styles.moreChip}
            >
              + Show one more
            </BubbleTarget>
          </motion.div>
        )}
      </div>

      <div aria-live="polite" style={styles.hobbyDescription}>
        <AnimatePresence mode="wait" initial={false}>
          {activeHobby && (
            <motion.div
              key={activeHobby.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              style={{ maxWidth: '640px' }}
            >
              <StretchText paragraphs={[activeHobby.description]} style={styles.body} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function ContactSection() {
  return (
    <div style={{ ...styles.stack, gap: 24 }}>
      <div style={styles.contactItem}>
        <Label style={styles.contactLabel}>Mail</Label>
        <BubbleTarget as="a" bubble="Email me" lift={false} href={`mailto:${personal.email}`} style={styles.email}>{personal.email}</BubbleTarget>
      </div>
      <div style={styles.contactItem}>
        <Label style={styles.contactLabel}>Phone number</Label>
        <BubbleTarget as="a" bubble="Call me" lift={false} href={personal.phoneHref} style={styles.email}>{personal.phone}</BubbleTarget>
      </div>
      <div style={styles.contactItem}>
        <Label style={styles.contactLabel}>LinkedIn</Label>
        <BubbleTarget as="a" bubble="New tab" lift={false} href={personal.linkedin} target="_blank" rel="noopener noreferrer" style={styles.email}>
          Pavel Lehmbeck ↗
        </BubbleTarget>
      </div>
    </div>
  )
}

const styles = {
  slashes: {
    color: ACCENT,
    marginRight: '0.6em',
  },
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  paragraphs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  body: {
    fontSize: '1rem',
    lineHeight: 1.7,
    color: INK,
  },
  meta: {
    fontSize: '0.9rem',
    color: MUTED,
  },
  subheading: {
    marginTop: '16px',
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: MUTED,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    listStyle: 'none',
  },
  listItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  itemName: {
    fontSize: '1.05rem',
    fontWeight: 600,
    color: INK,
  },
  itemMeta: {
    fontSize: '0.88rem',
    color: MUTED,
  },
  personal: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: '32px',
  },
  photoWrapper: {
    position: 'relative',
    width: '240px',
    maxWidth: '100%',
    aspectRatio: '1 / 1',
    flexShrink: 0,
  },
  // Clips the zoomed photo; the green border lines sit outside it.
  photoCrop: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    // The subject stands in the lower-left of the shot, so zoom in towards that corner.
    transform: 'scale(1.7)',
    transformOrigin: '30% 78%',
  },
  photoBorderRight: {
    position: 'absolute',
    right: '-5px',
    bottom: 0,
    width: '5px',
    height: 'calc(100% - 5px)',
    background: ACCENT,
  },
  photoBorderBottom: {
    position: 'absolute',
    right: 0,
    bottom: '-5px',
    height: '5px',
    width: 'calc(100% - 5px)',
    background: ACCENT,
  },
  personalText: {
    flex: '1 1 260px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  name: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
    fontWeight: 400,
    lineHeight: 1,
    color: INK,
  },
  role: {
    fontSize: '1rem',
    fontWeight: 600,
    color: ACCENT_TEXT,
  },
  pill: {
    alignSelf: 'flex-start',
    display: 'inline-block',
    textDecoration: 'none',
    background: 'transparent',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: `${INK}`,
    borderRadius: '100px',
    padding: '8px 18px',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: INK,
    cursor: 'pointer',
  },
  projectRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: '24px',
  },
  thumbButton: {
    flex: '0 0 240px',
    maxWidth: '100%',
    aspectRatio: '16 / 10',
    padding: 0,
    border: 'none',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  thumb: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  projectText: {
    flex: '1 1 260px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  cardNumber: {
    fontSize: '0.72rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: MUTED,
  },
  cardName: {
    fontSize: '1.2rem',
    fontWeight: 700,
  },
  cardTitle: {
    fontSize: '0.92rem',
    color: 'var(--b-soft)',
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '6px',
  },
  tag: {
    fontSize: '0.72rem',
    padding: '3px 10px',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-line-strong)',
    borderRadius: '100px',
  },
  job: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  jobHead: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
  },
  company: {
    fontSize: '0.92rem',
    fontWeight: 600,
    color: ACCENT_TEXT,
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: '14px',
  },
  chip: {
    fontFamily: 'inherit',
    fontSize: '0.88rem',
    padding: '5px 14px',
    borderRadius: '100px',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    background: 'var(--b-chip)',
    color: INK,
    cursor: 'pointer',
  },
  chipActive: {
    background: ACCENT,
    borderColor: ACCENT,
    color: '#000',
    fontWeight: 600,
  },
  hobbyDescription: {
    minHeight: '1.7em',
  },
  moreChip: {
    fontFamily: 'inherit',
    fontSize: '0.88rem',
    padding: '5px 14px',
    borderRadius: '100px',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1.5px',
    borderStyle: 'dashed',
    borderColor: 'var(--b-faint)',
    background: 'transparent',
    color: 'var(--b-faint)',
    cursor: 'pointer',
  },
  contactItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  contactLabel: {
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: MUTED,
  },
  email: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: INK,
    textDecoration: 'none',
    wordBreak: 'break-all',
  },
}
