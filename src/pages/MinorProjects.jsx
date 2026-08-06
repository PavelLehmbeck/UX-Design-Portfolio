import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import mdust1 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST1.png'
import mdust2 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST2.png'
import mdust3 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST3.png'
import mdust4 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST4.png'
import mdust5 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST5.png'
import mdust6 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST6.png'
import mdust7 from '../assets/Case images/Minor Projects/MDU Solar Team/MDUST7.png'
import senior1 from '../assets/Case images/Minor Projects/Seniorpunkten/Senior1.png'
import senior2 from '../assets/Case images/Minor Projects/Seniorpunkten/Senior2.png'
import senior3 from '../assets/Case images/Minor Projects/Seniorpunkten/Senior3.png'
import senior4 from '../assets/Case images/Minor Projects/Seniorpunkten/Senior4.png'
import aivory1 from '../assets/Case images/Minor Projects/Aivory/Aivory1.png'
import aivory2 from '../assets/Case images/Minor Projects/Aivory/Aivory2.png'
import aivory3 from '../assets/Case images/Minor Projects/Aivory/Aivory3.png'
import aivory4 from '../assets/Case images/Minor Projects/Aivory/Aivory4.png'
import aivory5 from '../assets/Case images/Minor Projects/Aivory/Aivory5.png'
import granne1 from '../assets/Case images/Minor Projects/Granne På G/Granne1.png'
import granne2 from '../assets/Case images/Minor Projects/Granne På G/Granne2.png'
import granne3 from '../assets/Case images/Minor Projects/Granne På G/Granne3.png'
import granne4 from '../assets/Case images/Minor Projects/Granne På G/Granne4.png'
import granne5 from '../assets/Case images/Minor Projects/Granne På G/Granne5.png'
import granne6 from '../assets/Case images/Minor Projects/Granne På G/Granne6.png'
import granne7 from '../assets/Case images/Minor Projects/Granne På G/Granne7.png'
import net1 from '../assets/Case images/Minor Projects/Netikett/Net1.png'
import net2 from '../assets/Case images/Minor Projects/Netikett/Net2.png'
import net3 from '../assets/Case images/Minor Projects/Netikett/Net3.png'
import net4 from '../assets/Case images/Minor Projects/Netikett/Net4.png'
import net5 from '../assets/Case images/Minor Projects/Netikett/Net5.png'
import net6 from '../assets/Case images/Minor Projects/Netikett/Net6.png'
import net7 from '../assets/Case images/Minor Projects/Netikett/Net7.png'
import net8 from '../assets/Case images/Minor Projects/Netikett/Net8.png'
import lol1 from '../assets/Case images/Minor Projects/LoLalytics/Lol1.png'
import lol2 from '../assets/Case images/Minor Projects/LoLalytics/Lol2.png'
import lol3 from '../assets/Case images/Minor Projects/LoLalytics/Lol3.png'
import lol4 from '../assets/Case images/Minor Projects/LoLalytics/Lol4.png'
import brick1 from '../assets/Case images/Minor Projects/BRICK/BRICK1.png'
import brick2 from '../assets/Case images/Minor Projects/BRICK/BRICK2.png'
import brick3 from '../assets/Case images/Minor Projects/BRICK/BRICK3.png'

const project = projects.find(p => p.slug === 'minor-projects')

const linkStyle = {
  color: '#fff',
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
}

const sections = [
  {
    title: 'MDU Solar Team Website & Branding',
    body: (
      <>
        MDU Solar Team is a student-driven project that builds a racing car powered by solar energy. For the last year I&apos;ve responsible for the website and branding together with{' '}
        <a href="https://www.linkedin.com/in/adrian-olof-borges/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          Adrian Borges
        </a>
        .
      </>
    ),
    images: [mdust1, mdust2, mdust3, mdust4, mdust5, mdust6, mdust7],
  },
  {
    title: 'Seniorpunkten',
    body: 'Placeholder.',
    images: [senior1, senior2, senior3, senior4],
  },
  {
    title: 'Aivory Website',
    body: 'Placeholder.',
    images: [aivory1, aivory2, aivory3, aivory4, aivory5],
  },
  {
    title: 'Granne på G',
    body: 'Placeholder.',
    images: [granne1, granne2, granne3, granne4, granne5, granne6, granne7],
  },
  {
    title: 'Netikett-rörelsen',
    body: 'Placeholder.',
    images: [net1, net2, net3, net4, net5, net6, net7, net8],
  },
  {
    title: 'LoLalytics',
    body: 'Placeholder.',
    images: [lol1, lol2, lol3, lol4],
  },
  {
    title: 'BRICK',
    body: 'Placeholder.',
    images: [brick1, brick2, brick3],
  },
]

function Slideshow({ images }) {
  const [active, setActive] = useState(0)

  return (
    <div style={styles.slideshow}>
      <div style={styles.slideshowMain}>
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

export default function MinorProjects() {
  return (
    <ProjectLayout
      project={project}
      intro="A few smaller projects that didn't need a full case study of their own, but are still worth showing."
      showHero={false}
      showToggle={false}
      showWipBanner={false}
      processContent={
        <div style={styles.sections}>
          {sections.map((section, i) => (
            <section key={section.title} style={styles.section}>
              <span style={styles.sectionNumber}>{String(i + 1).padStart(2, '0')}</span>
              <h2 style={styles.sectionTitle}>{section.title}</h2>
              <p style={styles.sectionText}>{section.body}</p>
              {section.images ? (
                <Slideshow images={section.images} />
              ) : (
                <div style={styles.imagePlaceholder}>Image placeholder</div>
              )}
            </section>
          ))}
        </div>
      }
    />
  )
}

const styles = {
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
  imagePlaceholder: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '320px',
    borderRadius: 0,
    border: '1px dashed rgba(255,255,255,0.3)',
    background: 'rgba(255,255,255,0.04)',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.9rem',
    letterSpacing: '0.05em',
  },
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
    height: '480px',
    background: '#0a0a0a',
    border: '1px solid rgba(255,255,255,0.12)',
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
    border: '1px solid rgba(255,255,255,0.15)',
    cursor: 'pointer',
    overflow: 'hidden',
    opacity: 0.6,
  },
  slideshowThumbActive: {
    borderColor: '#fff',
    opacity: 1,
  },
  slideshowThumbImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
}
