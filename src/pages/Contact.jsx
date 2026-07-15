import { profile } from '../data/profile.jsx'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thanks for reaching out! Wire this form up to a backend or service like EmailJS to make it live.')
  }

  return (
    <section className="content-section">
      <h2>Get in Touch</h2>
      <ul className="contact-info">
        <li>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li>Phone: {profile.phone}</li>
        <li>Location: {profile.location}</li>
        <li>LinkedIn: <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a></li>
      </ul>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" required />

        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
    </section>
  )
}
