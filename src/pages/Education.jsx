import { education } from '../data/profile.jsx'

export default function Education() {
  return (
    <section className="content-section">
      <h2>Education</h2>
      <div className="timeline">
        {education.map((item) => (
          <div className="timeline-item" key={item.school}>
            <span className="timeline-year">{item.year}</span>
            <div>
              <h3>{item.degree}</h3>
              <p className="timeline-school">{item.school}</p>
              <p className="timeline-score">{item.score}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
