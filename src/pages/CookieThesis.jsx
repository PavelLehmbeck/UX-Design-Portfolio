import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import cookiesUI1 from '../assets/Case images/Cookies/cookies UI.png'
import cookiesUI2 from '../assets/Case images/Cookies/cookies UI 2.png'
import cookiesUI3 from '../assets/Case images/Cookies/cookies UI 3.png'
import affinityDiagram1 from '../assets/Case images/Cookies/Affinity diagram 1.png'
import affinityDiagram2 from '../assets/Case images/Cookies/Affinity diagram 2.png'

const project = projects.find(p => p.slug === 'cookie-thesis')

const collageImages = [cookiesUI1, cookiesUI2, cookiesUI3]

// Placeholder findings — swap in the real numbers/wording from the test sessions.
const testResults = [
  { stat: '5/6', label: 'expressed the time aspect of the prototype to be positive compared to traditional cookie popups' },
  { stat: '3/6', label: 'expressed overwhelmingly positive experience with the prototype compared to cookie-popups' },
  { stat: '4/6', label: 'Said the amount of consent questions were good or reasonable' },
  { stat: '4/6', label: 'Saw the customize feature as positive in their experience with the prototype' },
  { stat: '2/6', label: 'Expressed that the prototype had too many options to answer' },
  { stat: '2/6', label: 'Mentioned the language and/or terminology to be difficult to understand' },
  { stat: '3/6', label: 'Were unsure about the navigation of the prototye' },
]

const designGuidelines = [
  { text: 'Texts should be concise, but long enough to give an overall picture of function and purpose.', cite: 'Kulyk et al. 2018' },
  { text: 'Texts should be written in clear language to minimize the risk of uninformed decisions.', cite: 'Le & Nathala 2024' },
  { text: 'Text and buttons should be large and visible enough for users.', cite: 'Le & Nathala 2024' },
  { text: 'Consent options should be clearly formulated and simple for users.', cite: 'Habib et al. 2022' },
  { text: 'Consent options should be neutral, both in placement and appearance in the interface.', cite: 'Utz et al. 2019' },
  { text: 'The interface should not present too many choices, as this can overwhelm the user and impair their ability to make decisions.', cite: 'Yablonski, 2024' },
  { text: 'To reduce excise, present the most basic requirements, but give users the option for more detailed decisions.', cite: 'Cooper, 2014' },
  { text: 'Use chunking of cookies to reduce cognitive load and confusion in navigation.', cite: 'Yablonski, 2024' },
]

function ResultContent() {
  const [lightboxSrc, setLightboxSrc] = useState(null)
  const [prototypeKey, setPrototypeKey] = useState(0)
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
    <div style={styles.result}>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Live prototype</h2>
        <p style={styles.embedHint}>Try click the prototype</p>
        <div style={styles.prototypeEmbed}>
          <iframe
            key={prototypeKey}
            src="https://genre-oasis-01480864.figma.site"
            title="Cookie consent prototype"
            style={styles.prototypeIframe}
            loading="lazy"
          />
        </div>
        <div style={styles.embedActions}>
          <a
            href="https://genre-oasis-01480864.figma.site"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.prototypeLink}
          >
            Open in new tab ↗
          </a>
          <button
            type="button"
            onClick={() => setPrototypeKey(k => k + 1)}
            style={styles.restartButton}
          >
            ⟲ Restart
          </button>
        </div>
      </div>

      <div>
        <h2 style={styles.sectionTitle}>Images of Probe / Prototype</h2>
        <div style={styles.collage}>
          {collageImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              style={styles.collageImage}
              onClick={() => openLightbox(src)}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 style={styles.sectionTitle}>What people thought</h2>
        <div style={styles.statsGrid}>
          {testResults.map((result, i) => {
            const emphasis =
              i < 2 ? styles.statCardPositive
              : i >= testResults.length - 2 ? styles.statCardNegative
              : null
            return (
              <div key={i} style={{ ...styles.statCard, ...emphasis }}>
                <span style={styles.statNumber}>{result.stat}</span>
                <span style={styles.statLabel}>{result.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <h2 style={styles.sectionTitle}>Takeaways</h2>
        <ol style={styles.takeawaysList}>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>1.</span>
            Clear want of an automatic system for collecting cookie consent in order to avoid friction in daily internet use.
          </li>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>2.</span>
            Cookie preferences in browser settings would potentially make more users edit their preferences according to their wants.
          </li>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>3.</span>
            A system that effectively educates the user of cookies would have better compliance with GDPR. This requires time to want to be spent on the system from the user.
          </li>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>4.</span>
            Popups should be avoided at all costs.
          </li>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>5.</span>
            An automatic system needs clear signals and indications to the user that it's working. This is in order to make the user feel safe and trust in the system.
          </li>
          <li style={styles.takeawayItem}>
            <span style={styles.takeawayMarker}>6.</span>
            In order to verify such system, further research is needed. My recommendation is to hand out users a more working prototype and gather user data over a longer period of time.
          </li>
        </ol>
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
  )
}

export default function CookieThesis() {
  const [prototypeKey, setPrototypeKey] = useState(0)

  return (
    <ProjectLayout
      project={project}
      showHero={false}
      showWipBanner={false}
      intro="
      Data cookies has always been a pete peeve of mine. Surely there are better ways
      to design pop-ups than what you encounter every single day? Turns out, maybe the best design is to get rid of them. Sort of.
      Let me explain..."
      resultContent={<ResultContent />}
      processContent={
        <div style={styles.sections}>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>01</span>
            <h2 style={styles.sectionTitle}>What are cookies, anyway?</h2>
            <p style={styles.sectionText}>
              Cookies are small files websites store in your browser to remember
              information about you. They have a big range of usage and ethical levels.
            </p>
            <p style={styles.sectionText}>Some examples:</p>
            <div style={styles.examplesRow}>
              <div style={styles.exampleBox}>Which country you are browsing from</div>
              <div style={styles.exampleBox}>Buttons you click or pages you visit</div>
              <div style={{ ...styles.exampleBox, ...styles.statCardNegative }}>Your mental health status or menstrual cycle tracking</div>
            </div>
            <p style={styles.sectionText}>
              When you visit a website, very common practice is to simply narrow
              all the cookies down to:
            </p>
            <ol style={{ ...styles.takeawaysList, margin: 0 }}>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>1.</span>
                Necessary ones
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>2.</span>
                Performance and analytics
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>3.</span>
                Marketing
              </li>
            </ol>
            <p style={styles.sectionText}>
              These of course are complex to explain, so either websites opts into
              either having very long paragraphs explaining every detail (preferably
              in as small text as possible), or a short one-liner that barely
              explains anything at all.
            </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>02</span>
            <h2 style={styles.sectionTitle}>The problem</h2>
            <p style={styles.sectionText}>
              I could speak hours about the problems cookies presents. If you are
              interested, you should read my paper about it{' '}
              <a
                href="https://www.diva-portal.org/smash/record.jsf?pid=diva2%3A2072988&dswid=-9911"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.inlineLink}
              >
                here
              </a>.
            </p>
            <p style={styles.sectionText}>
              But to keep it short, cookies and its current system of gathering
              consent from the users present a lot of ethical issues. Most of it
              stems from the lack of good user experience, which leads to
              manipulation and taking advantage of the users. Research shows a
              significant high percentage of contradicting decision-making to
              when asked in person what they would want to have tracked. Also
              only does only 5,3% of all cookie interfaces actually comply with
              regulations, which to me, is f***ing crazy.
            </p>
            <blockquote style={styles.quote}>
              <p style={styles.quoteText}>
                94,7% of cookie systems does not comply with regulations.
              </p>
              <span style={styles.quoteCite}>— Bollinger et al. 2022</span>
            </blockquote>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>03</span>
            <h2 style={styles.sectionTitle}>What could be the solution?</h2>
            <p style={styles.sectionText}>
            As I was approaching the problem, I tried to make a design
            within the current system in place - <span style={styles.underline}>cookie pop-ups</span>. Though,
            the more I read about the issue I realized the challenge is
            not about how to make well-designed cookie-popups. Pop-ups are
            inherently not serving the purpose it is legally obligated to do,
            which is to inform as much as gathering consent. In order to create a
            better experience for internet users, a new system for cookies is needed.
            </p>
            <div style={styles.pivotRow}>
              <div style={{ ...styles.pivotBox, ...styles.statCardNegative }}>Designing cookie pop-ups</div>
              <svg style={styles.pivotArrow} width="100" height="16" viewBox="0 0 100 16">
                <path
                  d="M0,8 L88,8 M86,2 L98,8 L86,14"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ ...styles.pivotBox, ...styles.statCardPositive }}>Moving the context for cookies</div>
            </div>
            <p style={styles.sectionText}>
            One could argue that simply removing cookies as a whole would create a better  
            experience, which while not true, does have credibility to it. </p>

            <p style={styles.sectionText}>
            As a matter of fact, <span style={styles.underline}>cookies were invented for the sole purpose of
            bettering the user experience.</span> It acted as a way to have more seamless
            interaction between pages, and even between sessions. This is still true.
            Without them, most internet pages wouldn’t look any different to glorified
            blog pages. No online shops, no log-in functionality etc. Removing them is
            not an option. </p>

            <p style={styles.sectionText}>
            While we still need cookies, we still need a way to make a decision which
            ones we want or not. But does user have the need to customize them for every
            individual website? In order to know that, I needed to test it.
            </p>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>04</span>
            <h2 style={styles.sectionTitle}>Creating</h2>
            <p style={styles.sectionText}>
              I wanted to create a system that would allow the user to set their
              preferences once, which then would be sent to every website visited.
              This would be perceived to be done through a onboarding process with
              a new laptop browser, and preferences changed through browser settings.
            </p>
            <p style={styles.sectionText}>
              Making a Figma prototype that would act as a browser with essential
              functionality would take several weeks. Therefore, making it coded
              with AI was the way to go. The UI was prompted and created with
              Figma Make. It was prompted together with design guidelines created
              from collected research:
            </p>
            <h3 style={styles.subheading}>Design guidelines</h3>
            <div style={styles.guidelinesGrid}>
              {designGuidelines.map((guideline, i) => (
                <div key={i} style={styles.guidelineBox}>
                  <span>{guideline.text}</span>
                  <span style={styles.guidelineCite}>— {guideline.cite}</span>
                </div>
              ))}
            </div>
            <p style={styles.sectionText}>
              Underneath you can see the final design of the prototype. It focused on
              giving the users options that they would recognize, easy to answer as well
              as giving them the options to customize more detailed preferences.
            </p>
            <p style={styles.embedHint}>Try click the prototype</p>
            <div style={styles.prototypeEmbed}>
              <iframe
                key={prototypeKey}
                src="https://genre-oasis-01480864.figma.site"
                title="Cookie consent prototype"
                style={styles.prototypeIframe}
                loading="lazy"
              />
            </div>
            <div style={styles.embedActions}>
              <a
                href="https://genre-oasis-01480864.figma.site"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.prototypeLink}
              >
                Open in new tab ↗
              </a>
              <button
                type="button"
                onClick={() => setPrototypeKey(k => k + 1)}
                style={styles.restartButton}
              >
                ⟲ Restart
              </button>
            </div>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>05</span>
            <h2 style={styles.sectionTitle}>Testing</h2>
            <p style={styles.sectionText}>
              The testing was done through semi-structured interviews, with the prototype
              as a tool for the participants to explore the context of cookies in browser settings.
              These were my internal questions i wanted to have answered:
            </p>
            <blockquote style={styles.quote}>
              <span style={styles.questionLabel}>QUESTION 1</span>
              <p style={styles.questionText}>
                How do users experience the interface compared to traditional cookie
                banners, and what are considered clear advantages and disadvantages?
              </p>
            </blockquote>
            <blockquote style={styles.quote}>
              <span style={styles.questionLabel}>QUESTION 2</span>
              <p style={styles.questionText}>
                To what extent do users feel they can make an informed decision
                regarding the collection of their personal data?
              </p>
            </blockquote>
            <blockquote style={styles.quote}>
              <span style={styles.questionLabel}>QUESTION 3</span>
              <p style={styles.questionText}>
                What information and choices are perceived as desirable by users?
              </p>
            </blockquote>
            <p style={styles.sectionText}>
              The testing was done with 6 participants. They were deliberately hand-picked 
              to fit certain criterias:
            </p>
            <ul style={{ ...styles.takeawaysList, margin: 0 }}>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>—</span>
                Students at Mälardalen University
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>—</span>
                People i did not know
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>—</span>
                People with basic experience of internet use and interaction with websites
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>—</span>
                Exclusion of people with professional experience in data protection or similar connections to data usage
              </li>
            </ul>
            <p style={styles.sectionText}>
              After the semi-structured interviews, quotes were gathered, filtered
              and structured through affinity diagramming.
            </p>
            <div style={styles.affinityGrid}>
              <div>
                <img src={affinityDiagram1} alt="Affinity diagram before sorting" style={styles.affinityImage} />
                <p style={styles.imageCaption}>Before sorting</p>
              </div>
              <div>
                <img src={affinityDiagram2} alt="Affinity diagram after sorting" style={styles.affinityImage} />
                <p style={styles.imageCaption}>After sorting</p>
              </div>
            </div>
            <p style={styles.sectionText}>
              These are some of the important insights from the tests.
            </p>
            <div style={{ ...styles.statsGrid, marginTop: 0 }}>
              {testResults.map((result, i) => {
                const emphasis =
                  i < 2 ? styles.statCardPositive
                  : i >= testResults.length - 2 ? styles.statCardNegative
                  : null
                return (
                  <div key={i} style={{ ...styles.statCard, ...emphasis }}>
                    <span style={styles.statNumber}>{result.stat}</span>
                    <span style={styles.statLabel}>{result.label}</span>
                  </div>
                )
              })}
            </div>
          </section>
          <section style={styles.section}>
            <span style={styles.sectionNumber}>06</span>
            <h2 style={styles.sectionTitle}>Takeaways</h2>
            <ol style={{ ...styles.takeawaysList, margin: 0 }}>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>1.</span>
                Clear want of an automatic system for collecting cookie consent in order to avoid friction in daily internet use.
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>2.</span>
                Cookie preferences in browser settings would potentially make more users edit their preferences according to their wants.
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>3.</span>
                A system that effectively educates the user of cookies would have better compliance with GDPR. This requires time to want to be spent on the system from the user.
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>4.</span>
                Popups should be avoided at all costs.
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>5.</span>
                An automatic system needs clear signals and indications to the user that it's working. This is in order to make the user feel safe and trust in the system.
              </li>
              <li style={styles.takeawayItem}>
                <span style={styles.takeawayMarker}>6.</span>
                In order to verify such system, further research is needed. My recommendation is to hand out users a more working prototype and gather user data over a longer period of time.
              </li>
            </ol>
          </section>
        </div>
      }
    />
  )
}

const styles = {
  result: {
    display: 'flex',
    flexDirection: 'column',
    gap: '72px',
  },
  collage: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px',
    marginTop: '20px',
  },
  collageImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    objectPosition: 'top',
    border: '1px solid rgba(255,255,255,0.12)',
    cursor: 'zoom-in',
  },
  affinityGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px',
  },
  affinityImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    border: '1px solid rgba(255,255,255,0.12)',
  },
  imageCaption: {
    marginTop: '8px',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)',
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
  examplesRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
  },
  exampleBox: {
    flex: '1 1 160px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '120px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    fontSize: '1rem',
    color: '#fff',
    lineHeight: 1.5,
  },
  guidelinesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '16px',
  },
  guidelineBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    textAlign: 'center',
    minHeight: '90px',
    padding: '16px 20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '48px',
    fontSize: '0.95rem',
    color: '#fff',
    lineHeight: 1.6,
  },
  guidelineCite: {
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.5)',
  },
  pivotRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
  },
  pivotBox: {
    flex: '1 1 200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '120px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    fontSize: '1rem',
    color: '#fff',
    lineHeight: 1.5,
  },
  pivotArrow: {
    flexShrink: 0,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginTop: '20px',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
  },
  statCardPositive: {
    border: '1px solid rgba(134,239,172,0.5)',
  },
  statCardNegative: {
    border: '1px solid rgba(252,165,165,0.5)',
  },
  statNumber: {
    fontSize: '1.75rem',
    fontWeight: 700,
    color: '#fff',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: '#fff',
    lineHeight: 1.5,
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
  subheading: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#fff',
  },
  sectionText: {
    fontSize: '1.05rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  inlineLink: {
    color: '#fff',
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
  },
  embedHint: {
    fontStyle: 'italic',
    fontSize: '0.9rem',
    color: '#86efac',
  },
  prototypeEmbed: {
    position: 'relative',
    width: '100%',
    aspectRatio: '16 / 9',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.12)',
    containerType: 'inline-size',
  },
  prototypeIframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '1280px',
    height: '720px',
    border: 'none',
    transform: 'scale(calc(100cqw / 1280px))',
    transformOrigin: 'top left',
  },
  embedActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  prototypeLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 28px',
    borderRadius: '100px',
    background: '#fff',
    color: '#111',
    fontWeight: 700,
    fontSize: '0.95rem',
    letterSpacing: '0.02em',
    textDecoration: 'none',
  },
  restartButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 28px',
    borderRadius: '100px',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.95rem',
    letterSpacing: '0.02em',
    cursor: 'pointer',
  },
  underline: {
    textDecoration: 'underline',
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
  quoteText: {
    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
    fontWeight: 600,
    lineHeight: 1.4,
    color: '#fff',
  },
  quoteCite: {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: '0.02em',
  },
  questionLabel: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#888',
  },
  questionText: {
    fontSize: '1.15rem',
    fontWeight: 600,
    lineHeight: 1.5,
    color: '#fff',
  },
  takeawaysList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    listStyle: 'none',
    padding: 0,
    margin: '20px 0 0',
  },
  takeawayItem: {
    display: 'flex',
    gap: '12px',
    fontSize: '1.05rem',
    color: '#fff',
    lineHeight: 1.8,
  },
  takeawayMarker: {
    flexShrink: 0,
    color: 'rgba(255,255,255,0.4)',
  },
}
