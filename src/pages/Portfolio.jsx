import { useRef, useState, useEffect } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import Work from '../components/Work'
import Beyond from '../components/Beyond'
import Contact from '../components/Contact'
import ProjectsPopup from '../components/ProjectsPopup'

// About gets its own pinned "stage": delay 100vh, fade over the next 100vh,
// hold for 50vh, then release (100vh) into Work.
const ABOUT_FADE_DELAY_VH = 100
const ABOUT_FADE_DURATION_VH = 100
const ABOUT_HOLD_VH = 50
const ABOUT_RELEASE_VH = 100
const ABOUT_STAGE_VH = ABOUT_FADE_DELAY_VH + ABOUT_FADE_DURATION_VH + ABOUT_HOLD_VH + ABOUT_RELEASE_VH

// Hero is a permanent sticky background: only its blur animates, finishing before About starts to fade in.
const HERO_BLUR_VH = ABOUT_FADE_DELAY_VH

export default function Portfolio() {
  const mainRef = useRef(null)
  const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight)
  const [isProjectsOpen, setIsProjectsOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Driving everything off raw scroll pixels (rather than a target+offset useScroll) --
  // Framer Motion's target-based scrollYProgress doesn't reliably propagate to `opacity`
  // (transform-based values like `y` are unaffected, but opacity silently freezes).
  const { scrollY } = useScroll({ container: mainRef })
  const heroBlur = useTransform(scrollY, [0, viewportHeight * (HERO_BLUR_VH / 100)], [0, 15])

  // Continue darkening Hero to full black over the About -> Work release window,
  // so it bottoms out to black right as Work begins.
  const releaseStartVh = ABOUT_FADE_DELAY_VH + ABOUT_FADE_DURATION_VH + ABOUT_HOLD_VH
  const releaseEndVh = ABOUT_STAGE_VH
  const heroDarken = useTransform(scrollY, [viewportHeight * (releaseStartVh / 100), viewportHeight * (releaseEndVh / 100)], [1, 0])

  const aboutFadeStartPx = viewportHeight * (ABOUT_FADE_DELAY_VH / 100)
  const aboutFadeEndPx = viewportHeight * ((ABOUT_FADE_DELAY_VH + ABOUT_FADE_DURATION_VH) / 100)
  const aboutOpacity = useTransform(scrollY, [aboutFadeStartPx, aboutFadeEndPx], [0, 1])
  const aboutY = useTransform(scrollY, [aboutFadeStartPx, aboutFadeEndPx], [16, 0])
  // Belt-and-braces against a sticky/opacity compositor bug where some browsers keep
  // painting a stale frame of this layer after it scrolls out and back into view --
  // visibility fully drops it from painting instead of just blending it to transparent.
  const aboutVisibility = useTransform(scrollY, v => (v <= aboutFadeStartPx ? 'hidden' : 'visible'))

  // Hero is a bright background, so the nav starts dark. It crossfades to white
  // as soon as About starts fading in over it, stays white through About/Work,
  // then back to dark once Beyond's white background begins.
  const beyondStartVh = 100 + (ABOUT_STAGE_VH - 100) + 100
  const navColor = useTransform(
    scrollY,
    [
      aboutFadeStartPx,
      aboutFadeEndPx,
      viewportHeight * (beyondStartVh / 100) - 100,
      viewportHeight * (beyondStartVh / 100),
    ],
    ['#212121', '#fff', '#fff', '#212121']
  )

  return (
    <>
      <Nav
        onProjectsClick={() => setIsProjectsOpen(true)}
        onLogoClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
        color={navColor}
      />
      <ProjectsPopup isOpen={isProjectsOpen} onClose={() => setIsProjectsOpen(false)} />
      <main ref={mainRef}>
        <div id="hero1" style={styles.heroSticky}>
          <Hero blur={heroBlur} darken={heroDarken} />
        </div>
        <div style={styles.aboutStage}>
          <div id="about" style={styles.aboutAnchor} />
          <div style={styles.aboutSticky}>
            <About opacity={aboutOpacity} y={aboutY} visibility={aboutVisibility} />
          </div>
        </div>
        <Work />
        <Beyond />
        <Contact />
      </main>
    </>
  )
}

const styles = {
  heroSticky: {
    position: 'sticky',
    top: 0,
    height: '100vh',
    overflow: 'hidden',
    zIndex: 0,
    transform: 'translateZ(0)',
    willChange: 'transform',
  },
  aboutStage: {
    position: 'relative',
    height: `${ABOUT_STAGE_VH}vh`,
    marginTop: '-100vh',
    zIndex: 1,
  },
  aboutAnchor: {
    position: 'absolute',
    top: `${ABOUT_FADE_DELAY_VH + ABOUT_FADE_DURATION_VH}vh`,
    height: `${ABOUT_HOLD_VH + ABOUT_RELEASE_VH}vh`,
    width: '1px',
    pointerEvents: 'none',
  },
  aboutSticky: {
    position: 'sticky',
    top: 0,
    height: '100vh',
    overflow: 'hidden',
    transform: 'translateZ(0)',
    willChange: 'transform',
  },
}
