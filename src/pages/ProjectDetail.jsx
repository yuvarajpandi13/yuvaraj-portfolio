import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/profile.jsx'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = projects.find((p) => p.id === projectId)

  if (!project) {
    return (
      <section className="content-section">
        <h2>Project not found</h2>
        <Link to="/projects" className="btn btn-ghost">Back to Projects</Link>
      </section>
    )
  }

  return (
    <section className="content-section">
      <Link to="/projects" className="back-link">← Back to Projects</Link>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <ul className="stack-list">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </section>
  )
}
