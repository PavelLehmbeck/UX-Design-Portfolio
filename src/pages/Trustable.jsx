import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'

const project = projects.find(p => p.slug === 'trustable')

export default function Trustable() {
  return (
    <ProjectLayout
      project={project}
      intro="
      For those who are up to speed might know that self-driving cars
      are much safer than humans on the road. It's one easy to say, 
      but what do people really feel at a crossroad, stepping out in front of one?"
      resultContent={<p style={styles.description}>{project.description}</p>}
      processContent={
        <p style={styles.description}>
          Placeholder process text goes here. Walk through the research, the
          iterations, and the decisions that led to the final result above.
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
