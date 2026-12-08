import { motion } from 'framer-motion'
import BubbleTarget from '../bubble/BubbleTarget'
import { builderCategories, builderPresets } from '../../data/builderCategories'

export default function CategoryPicker({ selectedIds, onToggle, onPreset, onClear, isMobile }) {
  return (
    <div className="builder-hide-print" style={{ ...styles.console, ...(isMobile ? styles.consoleMobile : null) }}>
      <p style={styles.prompt}>
        <span style={styles.promptMark}>&gt;</span> What do you want to see?
        <span style={styles.cursor} className="builder-blink">_</span>
      </p>

      <div style={{ ...styles.chips, ...(isMobile ? styles.chipsMobile : null) }}>
        {builderCategories.map(c => {
          const selected = selectedIds.includes(c.id)
          return (
            <BubbleTarget
              as={motion.button}
              key={c.id}
              bubble={selected ? 'Remove' : 'Add'}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggle(c.id)}
              whileTap={{ scale: 0.95 }}
              style={{ ...styles.chip, ...(selected ? styles.chipSelected : null) }}
            >
              {selected ? '✓ ' : '+ '}{c.label}
            </BubbleTarget>
          )
        })}
      </div>

      <div style={styles.presets}>
        <span style={styles.presetLabel}>Or try:</span>
        {builderPresets.map(p => (
          <BubbleTarget key={p.label} bubble="Build this" lift={false} type="button" onClick={() => onPreset(p.ids)} style={styles.presetButton}>
            {p.label}
          </BubbleTarget>
        ))}
        {selectedIds.length > 0 && (
          <BubbleTarget bubble="Start over" lift={false} type="button" onClick={onClear} style={{ ...styles.presetButton, color: 'var(--b-faint)' }}>
            Clear all
          </BubbleTarget>
        )}
      </div>
    </div>
  )
}

const styles = {
  console: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    background: 'var(--b-bg)',
    padding: '16px 0',
    borderBottom: '1px solid var(--b-line-soft)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '14px',
  },
  consoleMobile: {
    padding: '12px 0',
    gap: '10px',
  },
  prompt: {
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    fontSize: '0.95rem',
    color: 'var(--b-ink)',
  },
  promptMark: {
    color: 'var(--b-accent-text)',
    marginRight: '6px',
  },
  cursor: {
    color: '#2ecc71',
    marginLeft: '2px',
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '8px',
  },
  chipsMobile: {
    flexWrap: 'nowrap',
    justifyContent: 'flex-start',
    overflowX: 'auto',
    alignSelf: 'stretch',
    margin: '0 -16px',
    padding: '0 16px 4px',
  },
  chip: {
    flex: '0 0 auto',
    background: 'transparent',
    // Longhands (not `border`) so state overrides of borderColor reset cleanly.
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--b-ink)',
    color: 'var(--b-ink)',
    fontFamily: 'inherit',
    fontSize: '0.88rem',
    fontWeight: 600,
    padding: '8px 16px',
    borderRadius: '100px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  chipSelected: {
    background: '#2ecc71',
    borderColor: '#2ecc71',
    color: '#000',
  },
  presets: {
    marginTop: '24px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '4px 14px',
    fontSize: '0.82rem',
  },
  presetLabel: {
    color: 'var(--b-faint)',
  },
  presetButton: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: 'var(--b-ink)',
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
    cursor: 'pointer',
  },
}
