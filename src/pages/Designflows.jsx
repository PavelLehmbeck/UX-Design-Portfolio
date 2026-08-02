import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import { useIsMobile } from '../hooks/useIsMobile'
import designflowsIntroImg from '../assets/Case images/Designflows/Designflows intro.png'
import resultat1Img from '../assets/Case images/Designflows/resultat1.png'
import resultat2Img from '../assets/Case images/Designflows/resultat2.png'

const project = projects.find(p => p.slug === 'designflows')

export default function Designflows() {
  const isMobile = useIsMobile()
  const [lightboxSrc, setLightboxSrc] = useState(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const lightboxOverlayRef = useRef(null)

  const openLightbox = (src) => {
    setLightboxSrc(src)
    setIsZoomed(false)
  }

  const closeLightbox = () => {
    setLightboxSrc(null)
    setIsZoomed(false)
  }

  useEffect(() => {
    if (!lightboxSrc) return
    const handleKeyDown = (e) => { if (e.key === 'Escape') closeLightbox() }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxSrc])

  const handleLightboxImageClick = (e) => {
    e.stopPropagation()
    if (isZoomed) {
      setIsZoomed(false)
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    const xRatio = (e.clientX - rect.left) / rect.width
    const yRatio = (e.clientY - rect.top) / rect.height
    setIsZoomed(true)
    requestAnimationFrame(() => {
      const overlay = lightboxOverlayRef.current
      if (!overlay) return
      overlay.scrollTo({
        left: xRatio * overlay.scrollWidth - overlay.clientWidth / 2,
        top: yRatio * overlay.scrollHeight - overlay.clientHeight / 2,
      })
    })
  }

  return (
    <ProjectLayout
      project={project}
      intro="For 4 days straight, the biggest design hotshots (and then me of course), compete to make the best design to a given context. Even though i did not win, I'm still proud of my process and result."
      heroImage={designflowsIntroImg}
      resultContent={
        <div style={styles.resultWrap}>
          <p style={styles.description}>{project.description}</p>
          <div style={styles.breakout}>
            <div style={{ ...styles.breakoutInner, ...(isMobile ? styles.breakoutInnerMobile : null) }}>
              <img
                src={resultat2Img}
                alt="Designflows result 2"
                style={styles.resultImage}
                onClick={() => openLightbox(resultat2Img)}
              />
              <img
                src={resultat1Img}
                alt="Designflows result 1"
                style={styles.resultImage}
                onClick={() => openLightbox(resultat1Img)}
              />
            </div>
          </div>

          <AnimatePresence>
            {lightboxSrc && (
              <motion.div
                ref={lightboxOverlayRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ ...styles.lightboxOverlay, ...(isZoomed ? styles.lightboxOverlayZoomed : null) }}
                onClick={() => closeLightbox()}
              >
                <motion.img
                  initial={{ scale: 0.96 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  src={lightboxSrc}
                  alt=""
                  style={{ ...styles.lightboxImage, ...(isZoomed ? styles.lightboxImageZoomed : null) }}
                  onClick={handleLightboxImageClick}
                />
                <button
                  type="button"
                  onClick={() => closeLightbox()}
                  style={styles.lightboxClose}
                  aria-label="Close"
                >
                  ✕
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      }
      processContent={
        <div style={styles.sections}>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>01</span>
            <h2 style={styles.sectionTitle}>Challenge: Make an App for... Hexabots?</h2>
            <p style={styles.sectionText}>
              If you don't know what Hexabots are, don't worry! Neither did I. 
            </p>
            <p style={styles.sectionText}>
              The Design brief started with taking you to the future where researchers
              and workers live on the Moon. In order to make quick advancements in their
              exploration and work, the Moonwalkers have assistance robots they call Hexabots.
              They are capable of doing a lot of things, <span style={styles.underline}>though not specified exactly what </span>
              . The features were therefore a design choice for the contestants to explore creative ideas. 
              
            </p>
            <p style={styles.sectionText}>
              Designflows required 2 types of deliverables.
            </p>
            <blockquote style={styles.quote}>
              <span style={styles.quoteLabel}>DELIVERABLE 1</span>
              <p style={styles.quoteText}>3x app images of finished, high quality designs.</p>
            </blockquote>
            <blockquote style={styles.quote}>
              <span style={styles.quoteLabel}>DELIVERABLE 2</span>
              <p style={styles.quoteText}>A wireflow of the user journey that captures the logic, usability and functionality</p>
            </blockquote>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>02</span>
            <h2 style={styles.sectionTitle}>Tell me more about the brief!</h2>
            <p style={styles.sectionText}>
              Unfortunately, by entering the competition, you take part of a disclosed
              document, which hinders me from sharing details about the brief. Though
              what i can share is my experience and process, as well as the result.
            </p>
            <h3 style={styles.subheading}>Where would I even start?</h3>
            <p style={styles.sectionText}>
              Like any good design, the key is to understand its users. The issue with
              these users, is that they dont exist. Luckily, the brief did include 
              user insights from a fictional early access phase. Without spoiling too much,
              i want to mention that these user insights were taken into consideration when
              designing - which any good design should. </p>

            <h2 style={styles.sectionTitle}>What's the creative process like?</h2>
            <p style={styles.sectionText}>
            Well, first I needed to understand what living on the moon even would be like. 
            For that, I needed to do some research and a lot of inspiration as well.
            </p>
            <p style={styles.sectionText}>
            Turns out, the way they count days are very different from on earth. 
            One Lunar day/night averages 14 earth days. That means certain moon locations
             go without sunlight for an entire month. Then there are the questions of 
             technical capabilities and limitations. How big are they? How do they charge? Do they fly? 
             Both usability and creativity are both enablers and showstoppers, 
             since no one really has the answers to these questions. 
        
             </p>
             <blockquote style={styles.quote}>
              <p style={styles.quoteText}>
                Imagine an Hexabot like an extremely sophisticated robot lawn mower. On the moon.
              </p>
             </blockquote>
          </section>
        </div>
      }
    />
  )
}

const styles = {
  resultWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  breakout: {
    position: 'relative',
    left: '50%',
    width: '100vw',
    transform: 'translateX(-50%)',
  },
  breakoutInner: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 80px',
  },
  breakoutInnerMobile: {
    padding: '0 20px',
  },
  resultImage: {
    display: 'block',
    width: '100%',
    height: 'auto',
    borderRadius: '12px',
    cursor: 'zoom-in',
  },
  lightboxOverlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.85)',
    cursor: 'zoom-out',
  },
  lightboxOverlayZoomed: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    overflow: 'auto',
    cursor: 'auto',
  },
  lightboxImage: {
    maxWidth: '90vw',
    maxHeight: '90vh',
    borderRadius: '10px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    cursor: 'zoom-in',
  },
  lightboxImageZoomed: {
    maxWidth: 'none',
    maxHeight: 'none',
    width: 'auto',
    height: 'auto',
    cursor: 'zoom-out',
  },
  lightboxClose: {
    position: 'fixed',
    top: '24px',
    right: '32px',
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    fontSize: '1.1rem',
    cursor: 'pointer',
  },
  description: {
    fontSize: '1.15rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  sections: {
    display: 'flex',
    flexDirection: 'column',
    gap: '72px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionNumber: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
    marginBottom: '-12px',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#fff',
  },
  sectionText: {
    fontSize: '1.05rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  underline: {
    textDecoration: 'underline',
    textDecorationColor: '#2ecc71',
    textUnderlineOffset: '2px',
  },
  quote: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    margin: '8px 0',
    padding: '8px 0 8px 28px',
    borderLeft: '3px solid rgba(255,255,255,0.3)',
  },
  quoteLabel: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
  },
  quoteText: {
    fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
    fontWeight: 600,
    lineHeight: 1.4,
    color: '#fff',
  },
  subheading: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#fff',
  },
}
