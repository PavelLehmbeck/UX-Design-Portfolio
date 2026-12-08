import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import { useIsMobile } from '../hooks/useIsMobile'
import designflowsIntroImg from '../assets/Case images/Designflows/Designflows intro.png'
import resultat1Img from '../assets/Case images/Designflows/resultat1.png'
import resultat2Img from '../assets/Case images/Designflows/resultat2.png'
import doodlesImg from '../assets/Case images/Designflows/designflows doodling.jpg'
import functionsImg from '../assets/Case images/Designflows/Designflow functions.jpg'
import flowchartImg from '../assets/Case images/Designflows/Designflows flowchart.jpg'
import prototyp1Img from '../assets/Case images/Designflows/Prototyp1.png'
import prototyp2Img from '../assets/Case images/Designflows/Prototyp2.png'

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

  const lightbox = (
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
  )

  return (
    <ProjectLayout
      project={project}
      intro={project.intro}
      heroImage={designflowsIntroImg}
      showWipBanner={false}
      resultContent={
        <div style={styles.resultWrap}>
          <div style={styles.resultText}>
            <p style={styles.description}>
              The final submission: high-fidelity app screens and a wireflow of the full
              user journey, designed in four days.
            </p>
            <p style={styles.description}>
              The app gives Moonwalkers one place to keep track of their Hexabots. The
              overview lists every registered Hexabot in its own high-contrast card, with a
              progress bar for its current task and battery shown as a familiar percentage.
              Selecting a Hexabot focuses on that one robot: how its current task is going,
              and which tasks it can take on next. Navigation moved to a dashboard button in
              the top right corner, after testing showed that the original bottom menu
              confused people.
            </p>
            <p style={styles.description}>
              With more time, I would test the task flow with more people and explore how
              Moonwalkers could coordinate several Hexabots at once.
            </p>
          </div>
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

          {lightbox}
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

            <h2 style={styles.sectionTitle}>Tell me more about the brief!</h2>
            <p style={styles.sectionText}>
              Unfortunately, the brief is confidential to the competition's participants,
              so I can't share its details. What I can share is my experience and
              process, as well as the result.
            </p>
            <h3 style={styles.subheading}>Where would I even start?</h3>
            <p style={styles.sectionText}>
              Like any good design, the key is to understand its users. The issue is that
              these users don't exist. Luckily, the brief did include
              user insights from a fictional early access phase. Without spoiling too much,
              I want to mention that these user insights were taken into consideration when
              designing - which any good design should. </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>02</span>
            <h2 style={styles.sectionTitle}>What's the creative process like?</h2>
            <p style={styles.sectionText}>
            Well, first I needed to understand what living on the Moon would even be like.
            For that, I needed to do some research and a lot of inspiration as well.
            </p>
            <p style={styles.sectionText}>
            Turns out, the way days work there is very different from on Earth.
            A lunar day lasts about 29.5 Earth days, so most places on the Moon get roughly
             two weeks of darkness at a time. Then there are the questions of
             technical capabilities and limitations. How big are they? How do they charge? Do they fly?
             Usability and creativity are both enablers and showstoppers,
             since no one really has the answers to these questions.

             </p>
             <img
               src={doodlesImg}
               alt="Designflows inspiration"
               style={styles.sectionImage}
               onClick={() => openLightbox(doodlesImg)}
             />
             <blockquote style={styles.quote}>
              <p style={styles.quoteText}>
                Imagine a Hexabot as an extremely sophisticated robot lawn mower. On the Moon.
              </p>
             </blockquote>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>03</span>
            <h2 style={styles.sectionTitle}>Ideation sessions. A lot of them.</h2>
            <p style={styles.sectionText}>
            After research, I did multiple ideation sessions in order to figure out all types 
            of possible functions that a Hexabot could have. I ran two more
            brainstorms, then sorted the ideas (some were unfeasible, even for a Moon robot).
            These are the functions that were considered for the Hexabot:
            </p>
            <img
              src={functionsImg}
              alt="Designflows ideation"
              style={styles.sectionImage}
              onClick={() => openLightbox(functionsImg)}
            />
            <p style={styles.sectionText}>
              The functions were then sorted into pages:
            </p>
            <div style={{ ...styles.pageNamesGrid, ...(isMobile ? styles.pageNamesGridMobile : null) }}>
              <div style={styles.pageNameBox}>Dashboard</div>
              <div style={styles.pageNameBox}>Overview</div>
              <div style={styles.pageNameBox}>Detailed HB View</div>
              <div style={styles.pageNameBox}>Map</div>
              <div style={styles.pageNameBox}>Emergency Protocol Dashboard (EPD)</div>
              <div style={styles.pageNameBox}>HB Setup</div>
              <div style={styles.pageNameBox}>HB Config</div>
              <div style={styles.pageNameBox}>Task Selection</div>
              <div style={styles.pageNameBox}>Spectate view</div>
              <div style={styles.pageNameBox}>Define Home and Station</div>
              <div style={styles.pageNameBox}>Voice Command</div>
            </div>
            <p style={styles.sectionText}>
              Since three of the pages were supposed to be high-fidelity, three pages were
              specified as well with functions.
            </p>
            <div style={styles.pagesGrid}>
              <div style={styles.pageBox}>
                <h3 style={styles.pageBoxTitle}>1. Overview</h3>
                <ul style={styles.list}>
                  <li>Current task</li>
                  <li>Battery %</li>
                  <li>Name</li>
                  <li>Storage?</li>
                  <li>Map of all HB's and Station</li>
                </ul>
              </div>
              <div style={styles.pageBox}>
                <h3 style={styles.pageBoxTitle}>2. Detailed View</h3>
                <ul style={styles.list}>
                  <li>Change task</li>
                  <li>Queue tasks</li>
                  <li>Name</li>
                  <li>Battery Expectancy</li>
                  <li>Summon / Recall</li>
                  <li>Spectate view</li>
                  <li>Charge mode?</li>
                  <li>Task progression / detailed status</li>
                  <li>HB Storage</li>
                </ul>
              </div>
              <div style={styles.pageBox}>
                <h3 style={styles.pageBoxTitle}>3. Dashboard</h3>
                <ul style={styles.list}>
                  <li>Set fav tasks</li>
                  <li>Define tasks</li>
                  <li>Set home</li>
                  <li>Voice commands</li>
                  <li>Configurations</li>
                  <li>Emergency Protocol Dashboard (EPD)</li>
                </ul>
              </div>
            </div>
          </section>

          <p style={styles.sectionText}>
            To structure up all the features in a way that would make most sense for the
            user, I made a logical flowchart connecting every page and function together.
          </p>

          <div style={styles.breakout}>
            <div style={{ ...styles.breakoutInner, ...(isMobile ? styles.breakoutInnerMobile : null) }}>
              <img
                src={flowchartImg}
                alt="Designflows flowchart"
                style={styles.resultImage}
                onClick={() => openLightbox(flowchartImg)}
              />
            </div>
          </div>

          <section style={styles.section}>
            <span style={styles.sectionNumber}>04</span>
            <h2 style={styles.sectionTitle}>Prototyping</h2>
            <p style={styles.sectionText}>
            The first concept I wanted to capture the main features of the product, 
            which was to get an overview of the Hexabots' statuses and give them tasks. 
            In the first image (left one) I wanted to create an easy look over all the 
            registered Hexabots, see their battery etc, as well as giving them quick and
             easy CTA buttons. The second image (right one) was focusing down on a single Hexabot. 
             The focus was to get an easy glance of how its doing in its current task and 
             structure available tasks. 
            </p>
            <img
              src={prototyp1Img}
              alt="Designflows prototype"
              style={styles.sectionImage}
              onClick={() => openLightbox(prototyp1Img)}
            />
            <p style={styles.sectionText}>
              While it managed to fit the features I wanted, the first iteration did have a
              few issues though:
            </p>
            <div style={{ ...styles.issuesGrid, ...(isMobile ? styles.issuesGridMobile : null) }}>
              <div style={styles.issueBox}>It lacks visual chunking</div>
              <div style={styles.issueBox}>Doesn't provide necessary information about its current tasks</div>
              <div style={styles.issueBox}>Visuals for battery takes unnecessary space and lacks visual clarity</div>
            </div>
            <h3 style={styles.subheading}>Iteration #2</h3>
            <p style={styles.sectionText}>
              To fix those issues, these were the resolutions for second iteration:
            </p>
            <ol style={styles.list}>
              <li>Every Hexabot got placed inside of a visual box with a higher contrast</li>
              <li>Removed ETA from the box, and added a progress bar with relevant information</li>
              <li>
                Removed icon for battery, slimmed the visual and placed % side of it to
                represent existing mental models of battery.
              </li>
            </ol>
            <img
              src={prototyp2Img}
              alt="Designflows prototype iteration 2"
              style={{ ...styles.sectionImage, maxWidth: '160px' }}
              onClick={() => openLightbox(prototyp2Img)}
            />
            <p style={styles.sectionText}>
              I tested this version with anyone I could get my hands on. Feedback was
              largely positive, but understanding the context still took more effort than
              it should have. One question kept coming up:
            </p>
            <blockquote style={styles.quote}>
              <p style={styles.quoteText}>&quot;Am I on the dashboard right now...?&quot;</p>
            </blockquote>
            <p style={styles.sectionText}>
              This was a signal that the menu buttons did NOT work as intended. I had to
              redo a few things. The changes I made:
            </p>
            <ol style={styles.list}>
              <li>Removed the page-swap-styled menu in the bottom middle of the screen</li>
              <li>Added a menu button in the top right corner, illustrating a Dashboard</li>
              <li>Added a page title that says &quot;Your Hexabots&quot;</li>
            </ol>
            <p style={styles.sectionText}>
              With only a few more days to go, I started adding details to the design,
              like colors, shadows and a mockup map of the Moon with the Hexabot.
            </p>
          </section>

          {lightbox}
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
  sectionImage: {
    display: 'block',
    width: '100%',
    maxWidth: '280px',
    height: 'auto',
    borderRadius: '12px',
    margin: '8px 0',
    alignSelf: 'center',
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
  resultText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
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
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingLeft: '24px',
    fontSize: '1.05rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  issuesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  issuesGridMobile: {
    gridTemplateColumns: '1fr',
  },
  issueBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '100px',
    padding: '16px 20px',
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid #ef4444',
    borderRadius: 0,
    fontSize: '0.95rem',
    color: '#fff',
    lineHeight: 1.5,
  },
  pageNamesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  pageNamesGridMobile: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  pageNameBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '64px',
    padding: '12px 16px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 0,
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#fff',
    lineHeight: 1.4,
  },
  pagesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
  },
  pageBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 0,
  },
  pageBoxTitle: {
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#fff',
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
