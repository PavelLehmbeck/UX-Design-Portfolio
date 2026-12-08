import { motion } from 'framer-motion'

const TONES = {
  positive: '#86efac',
  negative: '#fca5a5',
  neutral: '#ffffff',
}

function Person({ lit, color, delay }) {
  return (
    <motion.svg
      viewBox="0 0 24 32"
      width="22"
      height="29"
      aria-hidden="true"
      initial={{ opacity: 0.25, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      style={{
        fill: lit ? color : 'rgba(255, 255, 255, 0.16)',
        // A soft glow on the participants the finding applies to.
        filter: lit ? `drop-shadow(0 0 6px ${color}99)` : 'none',
      }}
    >
      <circle cx="12" cy="7" r="6" />
      <path d="M1 31c0-7.2 4.9-12 11-12s11 4.8 11 12z" />
    </motion.svg>
  )
}

// A research finding shown as a row of participants, e.g. "5/6" lights up five of six people.
export default function PeopleStat({ stat, label, tone = 'neutral' }) {
  const [count, total] = stat.split('/').map(Number)
  const color = TONES[tone] ?? TONES.neutral

  return (
    <div style={{ ...styles.card, borderColor: tone === 'neutral' ? 'rgba(255,255,255,0.12)' : `${color}80` }}>
      <div role="img" aria-label={`${count} of ${total} participants`} style={styles.people}>
        {Array.from({ length: total }, (_, i) => (
          <Person key={i} lit={i < count} color={color} delay={i * 0.06} />
        ))}
      </div>
      <p style={styles.label}>
        <span style={{ ...styles.count, color }}>{count} of {total}</span> {label}
      </p>
    </div>
  )
}

const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    borderWidth: '1px',
    borderStyle: 'solid',
  },
  people: {
    display: 'flex',
    gap: '6px',
  },
  label: {
    fontSize: '0.9rem',
    color: '#fff',
    lineHeight: 1.5,
  },
  count: {
    fontWeight: 700,
  },
}
