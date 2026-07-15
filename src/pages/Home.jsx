import { Link } from 'react-router-dom'
import { profile } from '../data/profile.jsx'

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">{profile.title}</p>
      <h1>Hi, I'm {profile.name.split(' ')[0]}.</h1>
      <p className="hero-sub">{profile.objective}</p>
      <div className="hero-actions">
        <Link to="/projects" className="btn btn-primary">View Projects</Link>
        <Link to="/contact" className="btn btn-ghost">Get in Touch</Link>
      </div>
      <div className="skill-list home-skills">
        {profile.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  )
}
