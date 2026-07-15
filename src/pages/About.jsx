import { profile } from '../data/profile.jsx'

export default function About() {
  return (
    <section className="content-section">
      <h2>About Me</h2>
      <p>{profile.objective}</p>

      <h3>Skills</h3>
      <ul className="skill-list">
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h3>Currently Learning</h3>
      <p>{profile.currentCourse}</p>

      <h3>Certifications</h3>
      <ul className="cert-list">
        {profile.certifications.map((cert) => (
          <li key={cert}>{cert}</li>
        ))}
      </ul>
    </section>
  )
}
