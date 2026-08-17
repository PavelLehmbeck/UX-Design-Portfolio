import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import mdust1 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST1.png'
import mdust2 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST2.png'
import mdust3 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST3.png'
import mdust4 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST4.png'
import mdust5 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST5.png'
import mdust6 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST6.png'
import mdust7 from '../assets/Case images/Other Projects/MDU Solar Team/MDUST7.png'
import senior1 from '../assets/Case images/Other Projects/Seniorpunkten/Senior1.png'
import senior2 from '../assets/Case images/Other Projects/Seniorpunkten/Senior2.png'
import senior3 from '../assets/Case images/Other Projects/Seniorpunkten/Senior3.png'
import senior4 from '../assets/Case images/Other Projects/Seniorpunkten/Senior4.png'
import aivory1 from '../assets/Case images/Other Projects/Aivory/Aivory1.png'
import aivory2 from '../assets/Case images/Other Projects/Aivory/Aivory2.png'
import aivory3 from '../assets/Case images/Other Projects/Aivory/Aivory3.png'
import aivory4 from '../assets/Case images/Other Projects/Aivory/Aivory4.png'
import aivory5 from '../assets/Case images/Other Projects/Aivory/Aivory5.png'
import granne1 from '../assets/Case images/Other Projects/Granne På G/Granne1.png'
import granne2 from '../assets/Case images/Other Projects/Granne På G/Granne2.png'
import granne3 from '../assets/Case images/Other Projects/Granne På G/Granne3.png'
import granne4 from '../assets/Case images/Other Projects/Granne På G/Granne4.png'
import granne5 from '../assets/Case images/Other Projects/Granne På G/Granne5.png'
import granne6 from '../assets/Case images/Other Projects/Granne På G/Granne6.png'
import granne7 from '../assets/Case images/Other Projects/Granne På G/Granne7.png'
import net1 from '../assets/Case images/Other Projects/Netikett/Net1.png'
import net2 from '../assets/Case images/Other Projects/Netikett/Net2.png'
import net3 from '../assets/Case images/Other Projects/Netikett/Net3.png'
import net4 from '../assets/Case images/Other Projects/Netikett/Net4.png'
import net5 from '../assets/Case images/Other Projects/Netikett/Net5.png'
import net6 from '../assets/Case images/Other Projects/Netikett/Net6.png'
import net7 from '../assets/Case images/Other Projects/Netikett/Net7.png'
import net8 from '../assets/Case images/Other Projects/Netikett/Net8.png'
import lol1 from '../assets/Case images/Other Projects/LoLalytics/Lol1.png'
import lol2 from '../assets/Case images/Other Projects/LoLalytics/Lol2.png'
import lol3 from '../assets/Case images/Other Projects/LoLalytics/Lol3.png'
import lol4 from '../assets/Case images/Other Projects/LoLalytics/Lol4.png'
import brick1 from '../assets/Case images/Other Projects/BRICK/BRICK1.png'
import brick2 from '../assets/Case images/Other Projects/BRICK/BRICK2.png'
import brick3 from '../assets/Case images/Other Projects/BRICK/BRICK3.png'

const project = projects.find(p => p.slug === 'other-projects')

const linkStyle = {
  color: '#fff',
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
}

const sections = [
  {
    title: 'MDU Solar Team Website & Branding',
    websiteUrl: 'https://mdusolarteam.se',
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
    body: 'This research and design project was aimed at making a digital platform for seniors in Västerås. It involved interviews, user testing, prototyping and facilitating workshops, all with seniors.',
    images: [senior1, senior2, senior3, senior4],
  },
  {
    title: 'Aivory Website',
    body: 'During my internship at Aivory, my responsibility was to come up with design ideas and a design language for the newly started business.',
    images: [aivory1, aivory2, aivory3, aivory4, aivory5],
  },
  {
    title: 'Granne på G',
    body: 'Granne på G is a student project by a few students in Umeå. They needed visual language to convey their business idea to people they presented it for. They reached out and asked me to iterate on a design that were fit to their expectations and goal.',
    images: [granne1, granne2, granne3, granne4, granne5, granne6, granne7],
  },
  {
    title: 'Netikett-rörelsen',
    body: 'Netikett-rörelsen is a schoolwork project that revolved around conveying complex information in a storytelling format. I created the mockup page "Netikett-rörelsen" to inform about the health consequences of internet and social media.',
    images: [net1, net2, net3, net4, net5, net6, net7, net8],
  },
  {
    title: 'LoLalytics',
    body: (
      <>
        <a href="https://lolalytics.com/lol/azir/build/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          LoLalytics is a website
        </a>
        {' '}to gather statistics and data from the popular video game League of Legends.
        Their website is known for providing the most useful data in this area, but having
        a terrible interface. Here are some design improvements to that website.
      </>
    ),
    images: [lol1, lol2, lol3, lol4],
  },
  {
    title: 'BRICK',
    body: "BRICK is a company that provides the service of renting powerbanks all around cities. At my internship at BRICK, i were responsible for the design of the app's onboarding screens, UI of their subscription page and minor UI elements like station designs.",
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

export default function OtherProjects() {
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
              {section.websiteUrl && (
                <a
                  href={section.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.websiteLink}
                >
                  Link to website ↗
                </a>
              )}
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
  websiteLink: {
    display: 'inline-flex',
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    border: '1px solid #fff',
    borderRadius: '100px',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    textDecoration: 'none',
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
