import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'
import designflowsIntroImg from '../assets/intro image designflows.png'

const project = projects.find(p => p.slug === 'designflows')

export default function Designflows() {
  return (
    <ProjectLayout
      project={project}
      intro="For 4 days straight, the biggest design hotshots (and then me of course), compete to make the best design to a given context. Even though i did not win, I'm still proud of my process and result."
      heroImage={designflowsIntroImg}
      resultContent={<p style={styles.description}>{project.description}</p>}
      processContent={
        <p style={styles.description}>
          Hello.
        </p>
      }
    />
  )
}

const styles = {
  description: {
    fontSize: '1.15rem',
    color: '#555',
    lineHeight: 1.8,
  },
}
