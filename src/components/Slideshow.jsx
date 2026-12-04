import { useState } from 'react'

export default function Slideshow({ images, height = 480 }) {
  const [active, setActive] = useState(0)

  return (
    <div style={styles.slideshow}>
      <div style={{ ...styles.slideshowMain, height }}>
        <img src={images[active]} alt="" style={styles.slideshowMainImage} />
      </div>
      <div style={styles.slideshowThumbs}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === active}
            style={{
              ...styles.slideshowThumb,
              ...(i === active ? styles.slideshowThumbActive : null),
            }}
          >
            <img src={src} alt="" style={styles.slideshowThumbImage} />
          </button>
        ))}
      </div>
    </div>
  )
}

const styles = {
  slideshow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  slideshowMain: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    background: '#0a0a0a',
    overflow: 'hidden',
  },
  slideshowMainImage: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
  slideshowThumbs: {
    display: 'flex',
    gap: '10px',
    overflowX: 'auto',
    paddingBottom: '4px',
  },
  slideshowThumb: {
    flex: '0 0 auto',
    width: '96px',
    height: '64px',
    padding: 0,
    background: '#0a0a0a',
    border: 'none',
    cursor: 'pointer',
    overflow: 'hidden',
    opacity: 0.6,
  },
  slideshowThumbActive: {
    opacity: 1,
  },
  slideshowThumbImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
}
