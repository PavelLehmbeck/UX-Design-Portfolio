import { motion, useTransform } from 'framer-motion'
import heroImage from '../assets/hero.png'
import { useIsMobile } from '../hooks/useIsMobile'

export default function Hero({ blur, darken }) {
  const filter = useTransform([blur, darken], ([v, d]) => `blur(${v}px) brightness(${(1 - (v / 15) * 0.6) * d})`)
  const isMobile = useIsMobile()

  return (
    <motion.section style={{ ...styles.section, filter }}>
      <img src={heroImage} alt="" style={{ ...styles.image, ...(isMobile ? styles.imageMobile : null) }} />
      <div style={{ ...styles.textBlock, ...(isMobile ? styles.textBlockMobile : null) }}>
        <h1 style={{ ...styles.title, ...(isMobile ? styles.titleMobile : null) }}>Value comes <br/> from design</h1>
        <h2 style={{ ...styles.subtitle, ...(isMobile ? styles.subtitleMobile : null) }}>Which starts with understanding people.<br/>And a bunch of sticky notes.</h2>
      </div>
    </motion.section>
  )
}

const styles = {
  section: {
    position: 'absolute',
    top: '-30px',
    left: '-30px',
    right: '-30px',
    bottom: '-30px',
    zIndex: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block',
  },
  imageMobile: {
    objectPosition: 'right center',
  },
  textBlock: {
    position: 'absolute',
    top: '45%',
    left: '15%',
    transform: 'translateY(-50%)',
    maxWidth: '50%',
  },
  textBlockMobile: {
    left: 0,
    right: 0,
    top: '26%',
    width: '100%',
    maxWidth: '100%',
    padding: '0 8%',
    textAlign: 'center',
  },
  title: {
    margin: 0,
    color: '#212121',
    fontSize: 'clamp(2.5rem, 10vw, 6rem)',
    fontWeight: 700,
    lineHeight: 0.95,
  },
  titleMobile: {
    fontSize: 'clamp(2.25rem, 12vw, 3rem)',
  },
  subtitle: {
    margin: 0,
    marginTop: '24px',
    color: '#212121',
    fontSize: '1.25rem',
    fontWeight: 700,
    maxWidth: '80%',
  },
  subtitleMobile: {
    marginTop: '16px',
    fontSize: '1rem',
    maxWidth: '100%',
  },
}
