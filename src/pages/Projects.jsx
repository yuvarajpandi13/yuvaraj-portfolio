import { Link } from 'react-router-dom'
import { projects } from '../data/profile.jsx'

export default function Projects() {
  return (
    <section className="content-section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <Link to={`/projects/${project.id}`} key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <span className="card-cta">View details →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
