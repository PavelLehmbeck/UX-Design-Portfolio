import { projects } from '../data/projects'
import ProjectLayout from './ProjectLayout'

const project = projects.find(p => p.slug === 'trustable')

export default function Trustable() {
  return (
    <ProjectLayout
      project={project}
      intro="
      If you follow the field, you've probably heard that self-driving cars
      are safer than human drivers. That's easy to say,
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
    color: '#fff',
    lineHeight: 1.8,
  },
}
