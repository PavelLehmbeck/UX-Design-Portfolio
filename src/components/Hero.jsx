import { motion, useTransform } from 'framer-motion'
import heroImage from '../assets/hero.png'

export default function Hero({ blur, darken }) {
  const filter = useTransform([blur, darken], ([v, d]) => `blur(${v}px) brightness(${(1 - (v / 15) * 0.6) * d})`)

  return (
    <motion.section style={{ ...styles.section, filter }}>
      <img src={heroImage} alt="" style={styles.image} />
      <div style={styles.textBlock}>
        <h1 style={styles.title}>Value comes <br/> from design</h1>
        <h2 style={styles.subtitle}>Which starts with understanding people.<br/>And a bunch of sticky notes.</h2>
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
    display: 'block',
  },
  textBlock: {
    position: 'absolute',
    top: '45%',
    left: '15%',
    transform: 'translateY(-50%)',
    maxWidth: '50%',
  },
  title: {
    margin: 0,
    color: '#212121',
    fontSize: '6rem',
    fontWeight: 700,
    lineHeight: 0.95,
  },
  subtitle: {
    margin: 0,
    marginTop: '24px',
    color: '#212121',
    fontSize: '1.25rem',
    fontWeight: 700,
    maxWidth: '80%',
  },
}
